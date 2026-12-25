/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from "keycloakify/login";
import enBase from "keycloakify/login/i18n/messages_defaultSet/en";
import type ruBase from "keycloakify/login/i18n/messages_defaultSet/ru";
import type { ThemeName } from "../kc.gen";
import { ruBaseFill as ruRealmFill } from "./i18n.ruBaseFill";
import { ruFeatureFill } from "./i18n.ruFeatureFill";

const ruBaseFill = { ...ruRealmFill, ...ruFeatureFill };

/** The same keys in English, taken from the stock bundle so `en` stays exactly as before. */
const enBaseFill = Object.fromEntries(
    Object.keys(ruBaseFill).map(key => [key, enBase[key as keyof typeof enBase]])
) as Record<keyof typeof ruBaseFill, string>;

/** Stock keys without Russian on purpose. */
type StaysInEnglish =
    // Names, the same in Russian.
    | "usb"
    | "nfc"
    | "bluetooth"
    | "totpAppFreeOTPName"
    | "totpAppGoogleName"
    | "totpAppMicrosoftAuthenticatorName"
    // Keycloak's text-mode sign-in (`display=console`), never on a page.
    | "browserContinuePrompt"
    | "browserContinueAnswer"
    | `console-${string}`;

const ru = {
    ...ruBaseFill,
    // Mid-sentence everywhere it is used («…, нажмите сюда, чтобы продолжить»).
    doClickHere: "нажмите сюда",
    pageExpiredExplanation:
        "Вход занял слишком много времени или был открыт в другом окне. Продолжите вход или начните его заново.",
    pageExpiredContinue: "Продолжить вход",
    pageExpiredRestart: "Начать вход заново",
    // Browser tab title: the brand, not the realm's displayName ("akzhol").
    loginTitle: "Вход в Akzhol",
    loginAccountTitle: "Вход в учётную запись",
    welcomeMessage: "Добро пожаловать в Akzhol!",
    "identity-provider-login-label": "Или войдите через",
    // First-broker-login pages (Google/Apple вход при существующем
    // email): этих двух ключей нет в базовом ru-бандле Keycloak 26 —
    // на устройствах они отображались по-английски.
    loginIdpReviewProfileTitle: "Проверьте данные профиля",
    requiredFields: "Обязательные поля"
};

type AssertNone<Missing extends never> = Missing;

/** Does not compile when a stock key would show in English on a Russian page. */
export type StockKeysWithoutRussian = AssertNone<
    Exclude<keyof typeof enBase, keyof typeof ruBase | keyof typeof ru | StaysInEnglish>
>;

/**
 * The Kazakh that i18n.kk.ts cannot give: the lines this theme adds, and the tab title with
 * the brand in it. Any other key is looked up in i18n.kk.ts, which has every stock key and is
 * loaded only for Kazakh — so the cast below leaves nothing in English.
 */
const kk = {
    pageExpiredExplanation:
        "Кіру тым ұзаққа созылды немесе басқа терезеде ашылды. Кіруді жалғастырыңыз немесе қайта бастаңыз.",
    pageExpiredContinue: "Кіруді жалғастыру",
    pageExpiredRestart: "Кіруді қайта бастау",
    loginTitle: "Akzhol жүйесіне кіру",
    welcomeMessage: "Akzhol-ға қош келдіңіз!"
} satisfies Record<Exclude<keyof typeof ru, keyof typeof enBase> | "loginTitle", string>;

/** @see: https://docs.keycloakify.dev/features/i18n */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withExtraLanguages({
        kk: {
            // As Keycloak labels it, beside its own «русский».
            label: "қазақ тілі",
            getMessages: () => import("./i18n.kk")
        }
    })
    .withCustomTranslations({
        ru,
        kk: kk as Record<keyof typeof ru, string>,
        en: {
            ...enBaseFill,
            doClickHere: "Click here",
            pageExpiredExplanation:
                "Signing in took too long or was opened in another window. Continue signing in or start over.",
            pageExpiredContinue: "Continue signing in",
            pageExpiredRestart: "Start over",
            loginTitle: "Sign in to Akzhol",
            loginAccountTitle: "Sign in to your account",
            welcomeMessage: "Welcome to Akzhol!",
            "identity-provider-login-label": "Or sign in with",
            // Same values as the base theme — present only because custom
            // translations must define every key for every locale.
            loginIdpReviewProfileTitle: "Update Account Information",
            requiredFields: "Required fields"
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
