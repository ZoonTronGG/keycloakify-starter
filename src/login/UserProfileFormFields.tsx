import { useMemo } from "react";
import StockUserProfileFormFields from "keycloakify/login/UserProfileFormFields";
import type { UserProfileFormFieldsProps } from "keycloakify/login/UserProfileFormFieldsProps";
import type { KcContext } from "./KcContext";

/**
 * The stock fields without «locale». Keycloak adds that attribute to every profile form of a
 * realm with several languages, and its own theme (user-profile-commons.ftl) sends the page's
 * language in a hidden input; Keycloakify draws it as an empty text field labelled «locale».
 */
export default function UserProfileFormFields(props: UserProfileFormFieldsProps<KcContext>) {
    const { kcContext } = props;

    const pageLanguage =
        kcContext.realm.internationalizationEnabled && kcContext.profile.attributesByName.locale !== undefined
            ? kcContext.locale?.currentLanguageTag
            : undefined;

    // The form keeps its state by the identity of kcContext, so the copy is made once.
    const shownKcContext = useMemo(() => {
        if (pageLanguage === undefined) {
            return kcContext;
        }

        const attributesByName = Object.fromEntries(Object.entries(kcContext.profile.attributesByName).filter(([name]) => name !== "locale"));

        return { ...kcContext, profile: { ...kcContext.profile, attributesByName } };
    }, [kcContext, pageLanguage]);

    return (
        <>
            {pageLanguage !== undefined && <input type="hidden" id="locale" name="locale" value={pageLanguage} />}
            <StockUserProfileFormFields {...props} kcContext={shownKcContext} />
        </>
    );
}
