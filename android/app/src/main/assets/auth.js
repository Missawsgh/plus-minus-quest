/* Parent Account & Email Activation Client (Firebase Auth REST API) for Kids Brain Quest v6.2.0
 * Strictly Parent-Only behind the Parent Math Gate (Google Play Families Policy compliant).
 * Children NEVER enter email addresses or create online accounts.
 *
 * Developer setup (free Firebase Spark plan):
 *   1. Create a free Firebase project at https://console.firebase.google.com
 *   2. Enable Authentication -> Sign-in method -> Email/Password
 *   3. Paste your Web API Key below in DEFAULT_FIREBASE_WEB_API_KEY (or in Parent Hub -> Auth Setup)
 */
(function () {
  'use strict';

  const DEFAULT_FIREBASE_WEB_API_KEY = '';
  const AUTH_BASE = 'https://identitytoolkit.googleapis.com/v1';
  const TOKEN_BASE = 'https://securetoken.googleapis.com/v1/token';

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function resolveKey(apiKey) {
    return String(apiKey || DEFAULT_FIREBASE_WEB_API_KEY || '').trim();
  }

  function mapError(code, lang) {
    const c = String(code || '').replace(/\s*:.*$/, '').trim();
    const L = (lang === 'ar' || lang === 'fr') ? lang : 'en';
    const table = {
      NO_API_KEY: {
        en: 'Email activation server is not configured yet. Open "Firebase Auth Setup" below and paste your free Firebase Web API Key.',
        ar: 'خدمة إرسال رابط التفعيل غير مُعدّة بعد. افتح "إعداد Firebase Auth" أدناه وألصق مفتاح Firebase Web API المجاني.',
        fr: 'Le serveur d’activation e-mail n’est pas encore configuré. Ouvre « Config Firebase Auth » ci-dessous et colle ta clé Web API Firebase gratuite.'
      },
      BAD_EMAIL: {
        en: 'Please enter a valid parent email address.',
        ar: 'يرجى إدخال بريد إلكتروني صحيح لولي الأمر.',
        fr: 'Merci de saisir une adresse e-mail parent valide.'
      },
      SHORT_PASSWORD: {
        en: 'Password must be at least 6 characters.',
        ar: 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.',
        fr: 'Le mot de passe doit contenir au moins 6 caractères.'
      },
      EMAIL_EXISTS: {
        en: 'This parent email is already registered — tap "Sign In" instead.',
        ar: 'هذا البريد مسجّل مسبقاً — اضغط "تسجيل الدخول" بدلاً من ذلك.',
        fr: 'Cet e-mail parent est déjà inscrit — utilise « Connexion ».'
      },
      INVALID_EMAIL: {
        en: 'Invalid email address format.',
        ar: 'صيغة البريد الإلكتروني غير صحيحة.',
        fr: 'Format d’adresse e-mail invalide.'
      },
      WEAK_PASSWORD: {
        en: 'Password is too weak (use at least 6 characters).',
        ar: 'كلمة المرور ضعيفة (استخدم 6 أحرف على الأقل).',
        fr: 'Mot de passe trop faible (6 caractères minimum).'
      },
      INVALID_LOGIN_CREDENTIALS: {
        en: 'Incorrect email or password.',
        ar: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
        fr: 'E-mail ou mot de passe incorrect.'
      },
      EMAIL_NOT_FOUND: {
        en: 'No parent account found with this email.',
        ar: 'لا يوجد حساب ولي أمر مسجّل بهذا البريد.',
        fr: 'Aucun compte parent trouvé avec cet e-mail.'
      },
      INVALID_PASSWORD: {
        en: 'Incorrect password.',
        ar: 'كلمة المرور غير صحيحة.',
        fr: 'Mot de passe incorrect.'
      },
      TOO_MANY_ATTEMPTS_TRY_LATER: {
        en: 'Too many requests — please wait a minute and try again.',
        ar: 'محاولات كثيرة جداً — انتظر دقيقة ثم حاول مجدداً.',
        fr: 'Trop de tentatives — patiente une minute avant de réessayer.'
      },
      OPERATION_NOT_ALLOWED: {
        en: 'Enable "Email/Password" in Firebase Console -> Authentication -> Sign-in method.',
        ar: 'فعّل خيار "Email/Password" داخل لوحة Firebase -> Authentication.',
        fr: 'Active « E-mail/Mot de passe » dans Firebase Console -> Authentication.'
      },
      API_KEY_INVALID: {
        en: 'Firebase Web API Key is invalid — check Project Settings -> Web API Key.',
        ar: 'مفتاح Firebase Web API غير صالح — تحقق من إعدادات مشروعك.',
        fr: 'Clé Web API Firebase invalide — vérifie les paramètres du projet.'
      },
      TOKEN_EXPIRED: {
        en: 'Session expired — please sign in again to refresh activation status.',
        ar: 'انتهت الجلسة — يرجى تسجيل الدخول مجدداً لتحديث حالة التفعيل.',
        fr: 'Session expirée — reconnecte-toi pour vérifier l’activation.'
      }
    };
    if (table[c]) return table[c][L];
    if (c.includes('API_KEY_INVALID') || c.includes('API key not valid')) return table.API_KEY_INVALID[L];
    if (c.includes('WEAK_PASSWORD')) return table.WEAK_PASSWORD[L];
    if (c.includes('INVALID_ID_TOKEN') || c.includes('USER_TOKEN_EXPIRED')) return table.TOKEN_EXPIRED[L];
    return code || (L === 'ar' ? 'تعذّر الاتصال بالخادم.' : L === 'fr' ? 'Erreur de connexion.' : 'Network or authentication error.');
  }

  async function authPost(path, body, apiKey, lang) {
    const key = resolveKey(apiKey);
    if (!key) throw new Error(mapError('NO_API_KEY', lang));
    const url = `${AUTH_BASE}/${path}?key=${encodeURIComponent(key)}`;
    const headers = { 'Content-Type': 'application/json' };
    if (lang) headers['X-Firebase-Locale'] = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';

    let resp;
    try {
      resp = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    } catch {
      throw new Error(lang === 'ar' ? 'لا يوجد اتصال بالإنترنت لإرسال رابط التفعيل.' : lang === 'fr' ? 'Hors ligne : connexion Internet requise pour l’activation e-mail.' : 'No internet connection — connect online to activate by email.');
    }
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const code = (data && data.error && data.error.message) || `HTTP_${resp.status}`;
      const err = new Error(mapError(code, lang));
      err.code = code;
      throw err;
    }
    return data;
  }

  async function refreshIdToken(refreshToken, apiKey, lang) {
    const key = resolveKey(apiKey);
    if (!key || !refreshToken) throw new Error(mapError('TOKEN_EXPIRED', lang));
    const resp = await fetch(`${TOKEN_BASE}?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.id_token) {
      throw new Error(mapError('TOKEN_EXPIRED', lang));
    }
    return { idToken: data.id_token, refreshToken: data.refresh_token || refreshToken };
  }

  async function registerAndSendActivation(email, password, apiKey, lang = 'en') {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPass = String(password || '');
    if (!EMAIL_RE.test(cleanEmail)) throw new Error(mapError('BAD_EMAIL', lang));
    if (cleanPass.length < 6) throw new Error(mapError('SHORT_PASSWORD', lang));

    const created = await authPost('accounts:signUp', {
      email: cleanEmail,
      password: cleanPass,
      returnSecureToken: true
    }, apiKey, lang);

    await authPost('accounts:sendOobCode', {
      requestType: 'VERIFY_EMAIL',
      idToken: created.idToken
    }, apiKey, lang);

    return {
      uid: created.localId || '',
      email: created.email || cleanEmail,
      idToken: created.idToken || '',
      refreshToken: created.refreshToken || '',
      emailVerified: false,
      activationSentAt: new Date().toISOString()
    };
  }

  async function signIn(email, password, apiKey, lang = 'en') {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPass = String(password || '');
    if (!EMAIL_RE.test(cleanEmail)) throw new Error(mapError('BAD_EMAIL', lang));
    if (cleanPass.length < 6) throw new Error(mapError('SHORT_PASSWORD', lang));

    const signed = await authPost('accounts:signInWithPassword', {
      email: cleanEmail,
      password: cleanPass,
      returnSecureToken: true
    }, apiKey, lang);

    const status = await checkVerification(signed.idToken, apiKey, signed.refreshToken, lang);
    return {
      uid: status.uid || signed.localId || '',
      email: status.email || signed.email || cleanEmail,
      idToken: status.idToken || signed.idToken || '',
      refreshToken: status.refreshToken || signed.refreshToken || '',
      emailVerified: Boolean(status.emailVerified)
    };
  }

  async function checkVerification(idToken, apiKey, refreshToken = '', lang = 'en') {
    let token = idToken;
    let rToken = refreshToken;
    try {
      const data = await authPost('accounts:lookup', { idToken: token }, apiKey, lang);
      const user = (data.users && data.users[0]) || {};
      return {
        uid: user.localId || '',
        email: user.email || '',
        emailVerified: Boolean(user.emailVerified),
        idToken: token,
        refreshToken: rToken
      };
    } catch (err) {
      if (rToken && (String(err.code || '').includes('TOKEN') || String(err.code || '').includes('CREDENTIAL'))) {
        const refreshed = await refreshIdToken(rToken, apiKey, lang);
        token = refreshed.idToken;
        rToken = refreshed.refreshToken;
        const data = await authPost('accounts:lookup', { idToken: token }, apiKey, lang);
        const user = (data.users && data.users[0]) || {};
        return {
          uid: user.localId || '',
          email: user.email || '',
          emailVerified: Boolean(user.emailVerified),
          idToken: token,
          refreshToken: rToken
        };
      }
      throw err;
    }
  }

  async function resendActivation(idToken, apiKey, refreshToken = '', lang = 'en') {
    let token = idToken;
    let rToken = refreshToken;
    try {
      await authPost('accounts:sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: token }, apiKey, lang);
      return { idToken: token, refreshToken: rToken, sent: true };
    } catch (err) {
      if (rToken && String(err.code || '').includes('TOKEN')) {
        const refreshed = await refreshIdToken(rToken, apiKey, lang);
        token = refreshed.idToken;
        rToken = refreshed.refreshToken;
        await authPost('accounts:sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: token }, apiKey, lang);
        return { idToken: token, refreshToken: rToken, sent: true };
      }
      throw err;
    }
  }

  async function sendPasswordReset(email, apiKey, lang = 'en') {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(cleanEmail)) throw new Error(mapError('BAD_EMAIL', lang));
    await authPost('accounts:sendOobCode', { requestType: 'PASSWORD_RESET', email: cleanEmail }, apiKey, lang);
    return { sent: true, email: cleanEmail };
  }

  window.ParentAuth = {
    hasDefaultKey: () => Boolean(DEFAULT_FIREBASE_WEB_API_KEY && DEFAULT_FIREBASE_WEB_API_KEY.trim()),
    isValidEmail: e => EMAIL_RE.test(String(e || '').trim()),
    registerAndSendActivation,
    signIn,
    checkVerification,
    resendActivation,
    sendPasswordReset
  };
})();
