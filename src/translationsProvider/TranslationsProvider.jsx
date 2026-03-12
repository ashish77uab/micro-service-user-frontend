// "use client";

// import { I18nextProvider } from "react-i18next";
// import { createInstance } from "i18next";
// import { useEffect, useState } from "react";
// import initTranslations from "../i18n/i18n";

// export default function TranslationsProvider({
//   children,
//   locale,
//   namespaces,
//   resources,
// }) {
//   const [i18nInstance, setI18nInstance] = useState(null);

//   useEffect(() => {
//     const initI18n = async () => {
//       const i18n = createInstance();
//       const { i18n: initializedI18n } = await initTranslations(
//         locale,
//         namespaces,
//         i18n,
//         resources
//       );
//       setI18nInstance(initializedI18n);
//     };

//     initI18n();
//   }, [locale, namespaces, resources]);

//   if (!i18nInstance) {
//     return (
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           height: "100vh",
//           fontSize: "18px",
//         }}
//       >
//         Loading translations...
//       </div>
//     );
//   }

//   return <I18nextProvider i18n={i18nInstance}>{children}</I18nextProvider>;
// }
"use client";

import { I18nextProvider } from "react-i18next";
import { createInstance } from "i18next";
import { useEffect, useState } from "react";
import initTranslations from "../i18n/i18n";

export default function TranslationsProvider({
  children,
  locale,
  namespaces,
}) {
  const [i18nInstance, setI18nInstance] = useState(null);

  useEffect(() => {
    const instance = createInstance();

    initTranslations(locale, namespaces, instance)
      .then(({ i18n }) => {
        setI18nInstance(i18n);
      });

  }, [locale, namespaces]);

  if (!i18nInstance) {
    return <div className="opacity-0">{children}</div>; 
  }
  
  return <I18nextProvider i18n={i18nInstance}>{children}</I18nextProvider>;
}
