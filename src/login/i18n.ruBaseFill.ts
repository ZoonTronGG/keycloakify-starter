/**
 * Russian for base Keycloak 26 login keys that the stock `ru` bundle lacks. Without them a
 * page silently falls back to English — on 2026-10-21 a user on a Xiaomi phone landed on
 * «Page has expired / To restart the login process» with only «Нажмите сюда» in Russian.
 *
 * The first part covers the flows the realm runs (sign-in, Google broker, registration,
 * password reset, profile update, logout, error/info pages); the second one the pages that
 * open once a feature is switched on: passkeys, one-time and recovery codes, X.509, sign-in
 * on a device, organizations. i18n.ts does not compile while a stock key has neither
 * Russian nor a reason in `StaysInEnglish`.
 */
export const ruBaseFill = {
    doBack: "Назад",
    doIgnore: "Пропустить",
    doTryAgain: "Попробовать снова",
    doTryAnotherWay: "Попробовать другой способ",
    doConfirmDelete: "Подтвердить удаление",
    errorDeletingAccount: "При удалении учётной записи произошла ошибка",
    deletingAccountForbidden:
        "У вас недостаточно прав, чтобы удалить свою учётную запись. Обратитесь в поддержку.",
    registerTitle: "Регистрация",
    reauthenticate: "Чтобы продолжить, войдите ещё раз",
    authenticateStrong: "Чтобы продолжить, нужна дополнительная проверка",
    oauthGrantInformation:
        "Убедитесь, что доверяете {0}: узнайте, как {0} будет обращаться с вашими данными.",
    oauthGrantReview: "Вы можете ознакомиться с ",
    oauthGrantTos: "условиями использования.",
    oauthGrantPolicy: "политикой конфиденциальности.",
    updateEmailTitle: "Изменение email",
    emailUpdateConfirmationSentTitle: "Письмо для подтверждения отправлено",
    emailUpdateConfirmationSent:
        "Письмо для подтверждения отправлено на {0}. Следуйте инструкциям в нём, чтобы завершить смену email.",
    emailUpdatedTitle: "Email изменён",
    emailUpdated: "Email учётной записи изменён на {0}.",
    displayUnsupported: "Запрошенный тип отображения не поддерживается",
    browserRequired: "Для входа нужен браузер",
    browserContinue: "Чтобы завершить вход, нужен браузер",
    unknown: "Неизвестно",
    termsPlainText: "Условия использования ещё не определены.",
    termsAcceptanceRequired: "Необходимо принять условия использования.",
    acceptTerms: "Я принимаю условия использования",
    deleteCredentialTitle: "Удалить {0}",
    deleteCredentialMessage: "Удалить {0}?",
    hidePassword: "Скрыть пароль",
    showPassword: "Показать пароль",
    website: "Веб-сайт",
    phoneNumber: "Номер телефона",
    phoneNumberVerified: "Номер телефона подтверждён",
    gender: "Пол",
    birthday: "Дата рождения",
    zoneinfo: "Часовой пояс",
    profileScopeConsentText: "Профиль пользователя",
    emailScopeConsentText: "Адрес электронной почты",
    addressScopeConsentText: "Адрес",
    phoneScopeConsentText: "Номер телефона",
    offlineAccessScopeConsentText: "Доступ без входа в сеть",
    samlRoleListScopeConsentText: "Мои роли",
    rolesScopeConsentText: "Роли пользователя",
    organizationScopeConsentText: "Организация",
    restartLoginTooltip: "Начать вход заново",
    loginCredential: "Учётные данные",
    loginChooseAuthenticator: "Выберите способ входа",
    emailLinkIdp4: "Если вы уже подтвердили email в другом браузере,",
    emailLinkIdp5: "чтобы продолжить.",
    emailInstructionUsername:
        "Введите имя пользователя, и мы пришлём инструкции, как задать новый пароль.",
    pageExpiredTitle: "Страница устарела",
    pageExpiredMsg1: "Чтобы начать вход заново,",
    pageExpiredMsg2: "Чтобы продолжить вход,",
    "role_manage-account-links": "Управление связанными учётными записями",
    requiredFields: "Обязательные поля",
    invalidUsernameMessage: "Неверное имя пользователя.",
    invalidUsernameOrEmailMessage: "Неверное имя пользователя или email.",
    invalidPasswordMessage: "Неверный пароль.",
    expiredActionMessage: "Время действия истекло. Продолжите вход.",
    expiredActionTokenNoSessionMessage: "Время действия истекло.",
    expiredActionTokenSessionExistsMessage: "Время действия истекло. Начните заново.",
    sessionLimitExceeded: "Слишком много активных сеансов",
    "error-invalid-value": "Недопустимое значение.",
    "error-invalid-blank": "Укажите значение.",
    "error-empty": "Укажите значение.",
    "error-invalid-length": "Длина должна быть от {1} до {2}.",
    "error-invalid-length-too-short": "Минимальная длина — {1}.",
    "error-invalid-length-too-long": "Максимальная длина — {2}.",
    "error-invalid-email": "Неверный адрес электронной почты.",
    "error-invalid-number": "Неверное число.",
    "error-number-out-of-range": "Число должно быть от {1} до {2}.",
    "error-number-out-of-range-too-small": "Число должно быть не меньше {1}.",
    "error-number-out-of-range-too-big": "Число должно быть не больше {2}.",
    "error-pattern-no-match": "Недопустимое значение.",
    "error-invalid-uri": "Неверная ссылка.",
    "error-invalid-uri-scheme": "Неверная схема ссылки.",
    "error-invalid-uri-fragment": "Неверный фрагмент ссылки.",
    "error-user-attribute-required": "Заполните это поле.",
    "error-invalid-date": "Неверная дата.",
    "error-user-attribute-read-only": "Это поле нельзя изменить.",
    "error-username-invalid-character": "Значение содержит недопустимый символ.",
    "error-person-name-invalid-character": "Значение содержит недопустимый символ.",
    "error-invalid-multivalued-size":
        "Атрибут {0} должен содержать от {1} до {2} значений.",
    invalidPasswordBlacklistedMessage: "Неверный пароль: этот пароль запрещён.",
    invalidPasswordMaxLengthMessage: "Неверный пароль: максимальная длина — {0}.",
    invalidPasswordNotContainsUsernameMessage:
        "Неверный пароль: пароль не должен содержать имя пользователя.",
    invalidPasswordNotEmailMessage:
        "Неверный пароль: пароль не должен совпадать с email.",
    federatedIdentityUnavailableMessage:
        "Пользователь {0}, вошедший через {1}, не найден. Обратитесь в поддержку.",
    federatedIdentityUnmatchedEssentialClaimMessage:
        "Данные, полученные от поставщика входа, не прошли проверку. Обратитесь в поддержку.",
    confirmOverrideIdpTitle: "Связь с учётной записью уже существует",
    federatedIdentityConfirmOverrideMessage:
        "Вы связываете учётную запись {0} с учётной записью {1} {2}, но она уже связана с другой учётной записью {3} {4}. Заменить существующую связь новой?",
    nestedFirstBrokerFlowMessage:
        "Пользователь {0} {1} не связан ни с одной известной учётной записью.",
    confirmOverrideIdpContinue: "Да, заменить связь текущей учётной записью",
    updateEmailMessage:
        "Чтобы активировать учётную запись, обновите адрес электронной почты.",
    resetPasswordMessage: "Необходимо сменить пароль.",
    successLogout: "Вы вышли из учётной записи",
    cookieNotFoundMessage:
        "Не удалось продолжить вход: браузер не сохранил cookie. Разрешите cookie в браузере и попробуйте снова.",
    insufficientLevelOfAuthentication: "Требуемый уровень проверки не достигнут.",
    identityProviderMissingStateMessage: "В ответе поставщика входа нет параметра state.",
    identityProviderMissingCodeOrErrorMessage:
        "В ответе поставщика входа нет кода или сообщения об ошибке.",
    identityProviderInvalidResponseMessage: "Поставщик входа вернул неверный ответ.",
    identityProviderInvalidSignatureMessage:
        "Неверная подпись в ответе поставщика входа.",
    credentialSetupRequired: "Не удаётся войти: требуется настроить учётные данные.",
    emailVerifiedAlreadyMessage: "Ваш email уже подтверждён.",
    identityProviderAlreadyLinkedMessage:
        "Учётная запись {0} уже связана с другим пользователем.",
    confirmAccountLinking:
        "Подтвердите связь учётной записи {0} ({1}) с вашей учётной записью.",
    confirmEmailAddressVerification: "Подтвердите, что адрес {0} действителен.",
    confirmExecutionOfActions: "Выполните следующие действия",
    differentUserAuthenticated:
        "В этом сеансе вы уже вошли как другой пользователь «{0}». Сначала выйдите из учётной записи.",
    brokerLinkingSessionExpired:
        "Запрошено связывание учётной записи, но текущий сеанс больше не действителен.",
    proceedWithAction: "&raquo; Нажмите здесь, чтобы продолжить",
    acrNotFulfilled: "Требования к входу не выполнены",
    "requiredAction.TERMS_AND_CONDITIONS": "Условия использования",
    "requiredAction.UPDATE_PASSWORD": "Смена пароля",
    "requiredAction.UPDATE_PROFILE": "Обновление профиля",
    "requiredAction.VERIFY_EMAIL": "Подтверждение email",
    invalidTokenRequiredActions: "Действия, указанные в ссылке, недействительны",
    internalServerError: "Внутренняя ошибка сервера",
    "password-display-name": "Пароль",
    "password-help-text": "Войдите, указав пароль.",
    "auth-username-form-display-name": "Имя пользователя",
    "auth-username-form-help-text": "Начните вход, указав имя пользователя",
    "auth-username-password-form-display-name": "Имя пользователя и пароль",
    "auth-username-password-form-help-text": "Войдите, указав имя пользователя и пароль.",
    "identity-provider-redirector": "Войти через другого поставщика",
    "idp-email-verification-display-name": "Подтверждение email",
    "idp-email-verification-help-text": "Свяжите учётную запись, подтвердив email.",
    "idp-username-password-form-display-name": "Имя пользователя и пароль",
    "idp-username-password-form-help-text": "Свяжите учётную запись, войдя в неё.",
    finalDeletionConfirmation:
        "Удалённую учётную запись нельзя восстановить. Чтобы сохранить её, нажмите «Отмена».",
    irreversibleAction: "Это действие необратимо",
    deleteAccountConfirm: "Подтверждение удаления учётной записи",
    deletingImplies: "Удаление учётной записи означает:",
    errasingData: "Удаление всех ваших данных",
    loggingOutImmediately: "Немедленный выход из учётной записи",
    accountUnusable:
        "Дальнейшая работа в приложении с этой учётной записью будет невозможна",
    userDeletedSuccessfully: "Пользователь удалён",
    "access-denied": "Доступ запрещён",
    "access-denied-when-idp-auth": "Доступ запрещён при входе через {0}",
    "frontchannel-logout.title": "Выход",
    "frontchannel-logout.message": "Вы выходите из следующих приложений",
    logoutConfirmTitle: "Выход",
    logoutConfirmHeader: "Выйти из учётной записи?",
    doLogout: "Выйти",
    readOnlyUsernameMessage: "Имя пользователя нельзя изменить.",

    // ---- Features the realm can switch on. Keycloak 26.7.4's own Russian, except where it
    // is wrong or names a button differently (listed in the commit that added them).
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
