import { ruFeatureFill } from "./i18n.ruFeatureFill";

/**
 * Lines that Keycloak words itself, whatever the page's script holds: the names of the sign-in
 * methods, the errors, the headers and the list of actions of an info page. It reads them from
 * the theme's messages_*.properties, and what is missing there from its own.
 *
 * `keycloakify build` fills those files with the stock texts and i18n.kk.ts. vite.config.ts adds
 * these: the Russian of ruFeatureFill, so that both sides say the same, and the keys of
 * Keycloak 26.7.4 that Keycloakify does not know and Keycloak has no (or a wrong) line for.
 */
export const serverMessages = {
    ru: {
        ...ruFeatureFill,
        "recovery-authn-codes-display-name": "Код восстановления",
        "recovery-authn-codes-help-text":
            "Введите код восстановления из ранее созданного списка.",
        delegationScopeConsentText: "Передать токен администратору {0}?",
        didExistsMessage: "Такой DID уже существует.",
        doSwitchOrganization: "Сменить организацию",
        naturalPersonScopeConsentText: "Проверяемое удостоверение физического лица"
    },
    kk: {
        accountUpdatedTitle: "Есептік жазба жаңартылды",
        confirmEmailAddressVerificationHeader: "Электрондық пошта мекенжайын растау",
        emailVerifiedMessageHeader: "Электрондық пошта мекенжайы расталды",
        emailVerifiedAlreadyMessageHeader: "Электрондық пошта мекенжайы расталды",
        emailVerificationPending:
            "{0} мекенжайына растау хаты жіберілді. Хатты қайта жіберу үшін ештеңе өзгертпей «Растау» түймесін басыңыз немесе басқа электрондық пошта мекенжайын енгізіңіз.",
        emailVerificationCancelled: "Электрондық поштаны растауды әкімші болдырмады.",
        emailVerifySendCooldown: "Растау хатын қайта жіберу үшін {0} секунд күтіңіз.",
        "error-non-ascii-local-part-email":
            "Мекенжайдың @ белгісіне дейінгі бөлігінде тек ASCII таңбалары болуы керек.",
        identityProviderAlreadyLinkedToCurrentUserMessage:
            "Есептік жазбаңыз {0} тіркелгі провайдерімен бұрыннан байланыстырылған.",
        traceIdSupportMessage:
            "Қолдау қызметіне хабарласқанда мына идентификаторды көрсетіңіз: {0}",
        "requiredAction.UPDATE_EMAIL": "Электрондық поштаны жаңарту",
        "requiredAction.VERIFY_PROFILE": "Профильді тексеру",
        "requiredAction.update_user_locale": "Пайдаланушы тілін жаңарту",
        "requiredAction.idp_link": "Тіркелгі провайдерін байланыстыру",
        "requiredAction.delete_credential": "Тіркелгі деректерін жою",
        "requiredAction.delete_account": "Есептік жазбаны жою",
        codeSuccess: "Сәтті код",
        "code-clipboard-label": "Мазмұнын көрсету",
        "code-copy-label": "Алмасу буферіне көшіру",
        "code-copy-success": "Код алмасу буферіне көшірілді",
        "code-copy-failure": "Кодты алмасу буферіне көшіру мүмкін болмады",
        orgMemberAlready: "Сіз {1} ұйымының мүшесі болып тұрсыз.",
        orgDisabledMessage:
            "Ұйым қазір қолжетімсіз және жаңа мүшелерді қабылдай алмайды.",
        staleInviteOrgLink:
            "Сіз өткен сілтеме енді жарамсыз. Оның мерзімі өтіп кеткен немесе ол бұрын пайдаланылған болуы мүмкін.",
        doSwitchOrganization: "Ұйымды ауыстыру",
        did: "Сәйкестендіргіш (DID)",
        didExistsMessage: "Мұндай DID бұрыннан бар.",
        credentialOfferTitle: "{0} алыңыз",
        credentialOfferStep1:
            "{0} алу үшін келесі QR-кодты басқа құрылғыдағы цифрлық әмияныңызбен сканерлеңіз. Цифрлық әмияныңыз осы құрылғыда болса, ұсыныс сілтемесін тікелей ашыңыз.",
        credentialOfferStep2:
            "{0} әмияныңызға түскеннен кейін қолданбаға кіруді жалғастырыңыз.",
        credentialOfferUri: "Ұсыныс сілтемесі",
        delegationScopeConsentText: "Токенді {0} әкімшіге беру керек пе?",
        naturalPersonScopeConsentText: "Жеке тұлғаның тексерілетін куәлігі"
    }
} as const;
