/**
 * Russian for the stock keys of pages that open once the realm switches a feature on: passkeys,
 * one-time and recovery codes, X.509, sign-in on a device, organizations. Keycloak 26.7.4's own
 * wording, except where it is wrong or names a button differently (listed in e47294d).
 */
export const ruFeatureFill = {
    "auth-recovery-authn-code-form-display-name": "Код восстановления",
    "auth-recovery-authn-code-form-help-text":
        "Введите код восстановления из ранее созданного списка.",
    "auth-recovery-code-header": "Войти с кодом восстановления",
    "auth-recovery-code-info-message": "Введите указанный код восстановления.",
    "auth-recovery-code-prompt": "Код восстановления #{0}",
    configureBackupCodesMessage:
        "Для активации вашей учётной записи вам необходимо настроить резервные коды.",
    "recovery-code-config-header": "Коды восстановления",
    "recovery-code-config-warning-title":
        "Эти коды восстановления больше не появятся после того, как вы покинете эту страницу",
    "recovery-code-config-warning-message":
        "Обязательно распечатайте, скачайте или скопируйте их в менеджер паролей и сохраните. Отмена этой настройки удалит эти коды восстановления из вашей учётной записи.",
    "recovery-codes-print": "Печать",
    "recovery-codes-download": "Скачать",
    "recovery-codes-copy": "Копировать",
    "recovery-codes-copied": "Скопировано",
    "recovery-codes-confirmation-message": "Я сохранил эти коды в надёжном месте",
    "recovery-codes-action-complete": "Завершить настройку",
    "recovery-codes-action-cancel": "Отменить настройку",
    "recovery-codes-download-file-header":
        "Сохраните эти коды восстановления в надёжном месте.",
    "recovery-codes-download-file-description":
        "Коды восстановления — это одноразовые коды доступа, которые позволяют вам войти в свою учётную запись, если у вас нет доступа к аутентификатору.",
    "recovery-codes-download-file-date": "Эти коды были сгенерированы",
    "recovery-codes-label-default": "Коды восстановления",
    "recovery-codes-error-invalid": "Неверный код восстановления",
    "requiredAction.CONFIGURE_RECOVERY_AUTHN_CODES": "Генерация кодов восстановления",
    "otp-display-name": "Приложение-аутентификатор",
    "otp-help-text": "Введите проверочный код из приложения-аутентификатора.",
    "otp-reset-description": "Какую конфигурацию OTP следует удалить?",
    "error-reset-otp-missing-id": "Пожалуйста, выберите конфигурацию OTP.",
    loginTotpIntro:
        "Вам необходимо настроить генератор одноразовых паролей для доступа к этой учётной записи",
    "loginTotp.totp": "На основе времени",
    "loginTotp.hotp": "На основе счётчика",
    missingTotpDeviceNameMessage: "Укажите название устройства.",
    "requiredAction.CONFIGURE_TOTP": "Настроить одноразовый пароль",
    "webauthn-registration-title": "Регистрация ключа доступа",
    "webauthn-registration-init-label": "Ключ доступа (метка по умолчанию)",
    "webauthn-registration-init-label-prompt":
        "Пожалуйста, введите метку вашего зарегистрированного ключа доступа",
    "webauthn-login-title": "Вход по ключу доступа",
    "webauthn-doAuthenticate": "Войти с помощью ключа доступа",
    "webauthn-available-authenticators": "Доступные ключи доступа",
    "webauthn-createdAt-label": "Создан",
    "webauthn-unsupported-browser-text":
        "WebAuthn не поддерживается этим браузером. Попробуйте другой или обратитесь к администратору.",
    "webauthn-display-name": "Ключ доступа",
    "webauthn-help-text": "Используйте ключ доступа для входа.",
    "webauthn-passwordless-display-name": "Ключ доступа",
    "webauthn-passwordless-help-text": "Используйте ключ доступа для входа без пароля.",
    "webauthn-error-title": "Ошибка ключа доступа",
    "webauthn-error-registration": "Не удалось зарегистрировать ключ доступа.<br/> {0}",
    "webauthn-error-api-get":
        "Не удалось выполнить аутентификацию через ключ доступа.<br/> {0}",
    "webauthn-error-different-user":
        "Первый аутентифицированный пользователь не совпадает с пользователем, прошедшим аутентификацию через ключ доступа.",
    "webauthn-error-auth-verification":
        "Результат аутентификации ключа доступа недействителен.<br/> {0}",
    "webauthn-error-register-verification":
        "Результат регистрации ключа доступа недействителен.<br/> {0}",
    "webauthn-error-user-not-found":
        "Неизвестный пользователь, аутентифицированный через ключ доступа.",
    "requiredAction.webauthn-register-passwordless":
        "Регистрация ключа доступа для входа без пароля",
    "passkey-login-title": "Вход по ключу доступа",
    "passkey-doAuthenticate": "Войти с помощью ключа доступа",
    "passkey-autofill-select": "Выберите ключ доступа",
    "passkey-available-authenticators": "Доступные ключи доступа",
    "passkey-createdAt-label": "Создан",
    "passkey-unsupported-browser-text":
        "Ключи доступа не поддерживаются этим браузером. Попробуйте другой или обратитесь к администратору.",
    oauth2DeviceVerificationTitle: "Вход на устройстве",
    verifyOAuth2DeviceUserCode:
        "Введите код, предоставленный вашим устройством, и нажмите «Подтвердить»",
    oauth2DeviceInvalidUserCodeMessage: "Неверный код, попробуйте ещё раз.",
    oauth2DeviceExpiredUserCodeMessage:
        "Код устарел. Пожалуйста, вернитесь к устройству и попробуйте подключиться снова.",
    oauth2DeviceVerificationCompleteHeader: "Вход на устройстве выполнен",
    oauth2DeviceVerificationCompleteMessage:
        "Вы можете закрыть это окно браузера и вернуться на своё устройство.",
    oauth2DeviceVerificationFailedHeader: "Не удалось войти на устройстве",
    oauth2DeviceVerificationFailedMessage:
        "Вы можете закрыть это окно браузера, вернуться к своему устройству и повторить попытку подключения.",
    oauth2DeviceConsentDeniedMessage: "Отказано в согласии на подключение устройства.",
    oauth2DeviceAuthorizationGrantDisabledMessage:
        "Клиенту не разрешено инициировать OAuth 2.0 Device Authorization Grant. Поток отключён для клиента.",
    delegationCompleteHeader: "Успешный вход",
    delegationCompleteMessage:
        "Вы можете закрыть это окно браузера и вернуться в консольное приложение.",
    delegationFailedHeader: "Ошибка входа",
    delegationFailedMessage:
        "Вы можете закрыть это окно браузера, вернуться в консольное приложение и попробовать войти снова.",
    "auth-x509-client-username-form-display-name": "Сертификат X509",
    "auth-x509-client-username-form-help-text":
        "Войдите в систему, используя клиентский сертификат X509.",
    clientCertificate: "Сертификат клиента X509:",
    noCertificate: "[Нет сертификата]",
    doX509Login: "Вы войдёте в систему как:",
    "organization.confirm-membership.title":
        "Вы собираетесь присоединиться к организации ${kc.org.name}",
    "organization.confirm-membership":
        "Нажав на ссылку ниже, вы станете членом организации {0}:",
    "organization.member.register.title":
        "Создайте учётную запись, чтобы присоединиться к организации ${kc.org.name}",
    identityProviderLogoutFailure: "Ошибка выхода из SAML IdP",
    "saml.post-form.js-disabled":
        "JavaScript отключён. Настоятельно рекомендуем включить его. Нажмите кнопку ниже, чтобы продолжить.",
    "saml.artifactResolutionServiceInvalidResponse": "Не удалось разрешить артефакт.",
    "client_account-console": "Консоль аккаунта",
    internal: "Внутренний",
    "openshift.scope.user_info": "Информация о пользователе",
    "openshift.scope.user_check-access": "Информация о доступе пользователя",
    "openshift.scope.user_full": "Полный доступ",
    "openshift.scope.list-projects": "Список проектов"
} as const;
