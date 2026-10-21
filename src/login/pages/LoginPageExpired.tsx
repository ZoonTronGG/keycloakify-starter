import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

/**
 * «Страница устарела» — the login step the browser asked for is no longer the current one
 * (the sign-in took too long, a second tab/Custom Tab, or the Google round-trip came back to a
 * stale step). The stock page offered two inline «нажмите сюда» links glued to English
 * sentences; this one explains what happened and gives two full-width buttons.
 */
export default function LoginPageExpired(props: PageProps<Extract<KcContext, { pageId: "login-page-expired.ftl" }>, I18n>) {
    const { kcContext, i18n, Template, doUseDefaultCss, classes } = props;

    const { url } = kcContext;

    const { msg, msgStr } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} headerNode={msg("pageExpiredTitle")}>
            <div className="akzhol-form-wrapper">
                <p className="akzhol-register">{msg("pageExpiredExplanation")}</p>
                <div className="akzhol-form-buttons akzhol-form-buttons--stack">
                    <a id="loginContinueLink" className="akzhol-btn-primary akzhol-btn-link" href={url.loginAction}>
                        {msgStr("pageExpiredContinue")}
                    </a>
                    <a id="loginRestartLink" className="akzhol-btn-secondary akzhol-btn-link" href={url.loginRestartFlowUrl}>
                        {msgStr("pageExpiredRestart")}
                    </a>
                </div>
            </div>
        </Template>
    );
}
