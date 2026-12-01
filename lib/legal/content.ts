import {
  CONTACT_EMAIL,
  DATA_CONTROLLER,
  DELETE_ACCOUNT_PATH,
  PRIVACY_PATH,
  SITE_URL,
} from "@/lib/site";

export type Locale = "es" | "en";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
  ordered?: boolean;
};

export type PrivacyContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
  policyUrl: string;
  contactTitle: string;
  websiteLabel: string;
  emailLabel: string;
  deleteAccountCta: string;
  otherLanguage: { label: string; href: string };
};

export type DeleteAccountContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lastUpdated: string;
  intro: string;
  quickActionText: string;
  emailCta: string;
  emailSubject: string;
  privacyCta: string;
  sections: LegalSection[];
  contactTitle: string;
  websiteLabel: string;
  emailLabel: string;
  otherLanguage: { label: string; href: string };
};

const POLICY_URL_ES = `${SITE_URL}${PRIVACY_PATH.es}`;
const POLICY_URL_EN = `${SITE_URL}${PRIVACY_PATH.en}`;

export const privacyContent: Record<Locale, PrivacyContent> = {
  es: {
    metaTitle: "Política de privacidad de Matchpoint",
    metaDescription:
      "Política de privacidad de Matchpoint: qué datos recopilamos, cómo los usamos y cómo protegemos tu información personal.",
    title: "Política de privacidad",
    lastUpdated: "Última actualización: 01/12/2026",
    intro:
      'Matchpoint ("la App") respeta tu privacidad y trata los datos personales conforme a principios de legalidad, transparencia, minimización y seguridad. Esta política describe qué datos recopilamos, con qué finalidad, durante cuánto tiempo y qué derechos podés ejercer.',
    sections: [
      {
        title: "1. Responsable del tratamiento",
        paragraphs: [
          `El responsable de los datos tratados en Matchpoint es ${DATA_CONTROLLER}. Esta política aplica al uso de la aplicación móvil, a sus funcionalidades de torneos y a los servicios asociados necesarios para su funcionamiento.`,
        ],
      },
      {
        title: "2. Alcance de esta política",
        paragraphs: [
          "Esta política aplica a usuarios que crean cuenta, inician sesión, crean o administran torneos, se registran en equipos o interactúan con funcionalidades internas de la App. No aplica a servicios de terceros fuera del control del responsable, aunque puedan estar enlazados desde Matchpoint.",
        ],
      },
      {
        title: "3. Datos que recopilamos",
        items: [
          "Datos de cuenta e identidad: correo electrónico, nombre, apellido y nombre visible.",
          "Datos de perfil: género (si lo completás), teléfono (opcional) y preferencias de idioma.",
          "Datos de uso: torneos creados, equipos, inscripciones, invitaciones y acciones realizadas dentro de la plataforma.",
          "Datos técnicos y de seguridad: identificadores de sesión, información básica del dispositivo y registros operativos para prevención de fraude y estabilidad del servicio.",
          "Datos de ubicación del dispositivo (solo si otorgás el permiso): la App accede a tu ubicación únicamente mientras la estás usando, para mostrarte el clima de tu zona en el Feed y para completar la dirección de la sede cuando creás o editás un torneo con la opción de usar tu ubicación actual. Las coordenadas no se guardan en los servidores de Matchpoint ni se asocian a tu cuenta; la dirección de la sede que confirmes sí se guarda como texto junto al torneo.",
        ],
      },
      {
        title: "4. Finalidades y bases de tratamiento",
        paragraphs: ["Tratamos tus datos para:"],
        items: [
          "Crear, autenticar y administrar tu cuenta de usuario.",
          "Permitir el inicio de sesión con correo electrónico y contraseña o con tu cuenta de Google, y mantener sesiones seguras.",
          "Operar funcionalidades clave de Matchpoint: gestión de torneos, equipos, inscripciones e invitaciones.",
          "Mejorar rendimiento, seguridad, soporte técnico y calidad general del servicio.",
          "Mostrar el clima de tu zona y facilitar la carga y la visualización en el mapa de la sede de los torneos.",
        ],
      },
      {
        title: "5. Permisos y acceso al dispositivo",
        paragraphs: [
          "Matchpoint solicita solo los permisos necesarios para su funcionamiento. El permiso de ubicación es opcional y se usa solo mientras la App está en uso (nunca en segundo plano): si lo otorgás, la ubicación del dispositivo se usa para mostrar el clima en el Feed y para sugerir la dirección de la sede al crear o editar un torneo. Si no lo otorgás, el clima se muestra para una ubicación predeterminada y la sede se puede escribir a mano. Podés revocar el permiso en cualquier momento desde la configuración del dispositivo. Si en el futuro se incorporan permisos adicionales, se informará su finalidad previamente desde la App y/o en esta política.",
        ],
      },
      {
        title: "6. Compartición y encargados de tratamiento",
        paragraphs: [
          "No vendemos datos personales. Podemos compartir información con proveedores tecnológicos que actúan como encargados del tratamiento por cuenta del responsable (por ejemplo, autenticación, infraestructura, hosting, base de datos y diagnóstico de errores), exclusivamente para prestar el servicio y bajo obligaciones de confidencialidad y seguridad. Para mostrar el clima y los mapas, la App consulta servicios externos de pronóstico, mapas y geocodificación (por ejemplo, Open-Meteo, OpenStreetMap y Google Maps), a los que envía las coordenadas o la dirección consultada, pero no tu nombre ni tu correo.",
        ],
      },
      {
        title: "7. Transferencias internacionales",
        paragraphs: [
          "Algunos proveedores pueden procesar datos en jurisdicciones distintas a tu país. En esos casos, procuramos medidas contractuales y técnicas razonables para mantener un nivel adecuado de protección de datos.",
        ],
      },
      {
        title: "8. Conservación de datos",
        paragraphs: [
          "Conservamos tus datos mientras tu cuenta esté activa o mientras sean necesarios para operar Matchpoint, resolver disputas, prevenir abuso y cumplir obligaciones legales o regulatorias. Luego se eliminan o anonimizan cuando corresponda.",
        ],
      },
      {
        title: "9. Seguridad",
        paragraphs: [
          "Aplicamos medidas técnicas y organizativas razonables para proteger la información contra acceso no autorizado, alteración, pérdida o divulgación indebida. Ningún sistema es completamente infalible, pero revisamos y mejoramos controles de forma continua.",
        ],
      },
      {
        title: "10. Menores de edad",
        paragraphs: [
          "Matchpoint no está dirigida a menores de 13 años. Si detectamos datos de menores sin consentimiento válido, podremos restringir o eliminar la cuenta y los datos asociados.",
        ],
      },
      {
        title: "11. Tus derechos",
        paragraphs: [
          `Podés solicitar acceso, rectificación, actualización o eliminación de tus datos, así como retirar consentimientos cuando corresponda, escribiendo a: ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "12. Eliminación de cuenta",
        paragraphs: [
          "Podés solicitar la eliminación de tu cuenta y datos asociados por los canales de contacto indicados. Algunas evidencias operativas mínimas podrán conservarse temporalmente por motivos legales o de seguridad.",
        ],
      },
      {
        title: "13. Cambios en esta política",
        paragraphs: [
          "Podemos actualizar esta política para reflejar cambios legales, técnicos o funcionales. Publicaremos la versión vigente en esta misma URL:",
        ],
      },
    ],
    policyUrl: POLICY_URL_ES,
    contactTitle: "14. Contacto",
    websiteLabel: "Sitio web:",
    emailLabel: "Email:",
    deleteAccountCta: "Cómo eliminar tu cuenta",
    otherLanguage: { label: "English", href: PRIVACY_PATH.en },
  },
  en: {
    metaTitle: "Matchpoint Privacy Policy",
    metaDescription:
      "Matchpoint privacy policy: what data we collect, how we use it, and how we protect your personal information.",
    title: "Privacy Policy",
    lastUpdated: "Last updated: December 1, 2026",
    intro:
      'Matchpoint ("the App") respects your privacy and processes personal data under principles of lawfulness, transparency, minimization, and security. This policy explains what data we collect, why we use it, how long we keep it, and which rights you can exercise.',
    sections: [
      {
        title: "1. Data controller",
        paragraphs: [
          `${DATA_CONTROLLER} is the data controller for personal data processed through Matchpoint. This policy applies to the mobile app, tournament features, and related services required for operation.`,
        ],
      },
      {
        title: "2. Scope",
        paragraphs: [
          "This policy applies to users who create accounts, sign in, create or manage tournaments, register teams, or interact with internal app features. It does not apply to third-party services outside the controller's control, even if linked from Matchpoint.",
        ],
      },
      {
        title: "3. Data we collect",
        items: [
          "Account and identity data: email, first name, last name, and display name.",
          "Profile data: gender (if provided), phone number (optional), and language preferences.",
          "Usage data: tournaments, teams, registrations, invitations, and actions performed in the platform.",
          "Technical and security data: session identifiers, basic device information, and operational logs for fraud prevention and service stability.",
          "Device location data (only if you grant the permission): the App accesses your location only while you are using it, to show the weather for your area on the Feed and to fill in the venue address when you create or edit a tournament using the current-location option. Coordinates are not stored on Matchpoint servers or linked to your account; the venue address you confirm is saved as text with the tournament.",
        ],
      },
      {
        title: "4. Purposes and legal basis",
        paragraphs: ["We process your data to:"],
        items: [
          "Create, authenticate, and manage your user account.",
          "Enable sign-in with email and password or with your Google account, and maintain secure sessions.",
          "Operate core Matchpoint features: tournaments, teams, registrations, and invitations.",
          "Improve performance, security, technical support, and overall service quality.",
          "Show the weather for your area and make it easier to enter tournament venues and display them on a map.",
        ],
      },
      {
        title: "5. Device permissions",
        paragraphs: [
          "Matchpoint requests only the permissions needed for app operation. The location permission is optional and is used only while the App is in use (never in the background): if you grant it, your device location is used to show the weather on the Feed and to suggest the venue address when creating or editing a tournament. If you do not grant it, the weather is shown for a default location and the venue can be typed in manually. You can revoke the permission at any time in your device settings. If additional permissions are added in the future, their purpose will be clearly disclosed in-app and/or in this policy before use.",
        ],
      },
      {
        title: "6. Sharing and processors",
        paragraphs: [
          "We do not sell personal data. We may share data with technology providers acting as processors on behalf of the controller (for example, authentication, infrastructure, hosting, database, and error diagnostics services), strictly to provide the service and under confidentiality and security obligations. To show weather and maps, the App queries external forecast, mapping, and geocoding services (for example, Open-Meteo, OpenStreetMap, and Google Maps), sending them the coordinates or address being looked up, but not your name or email.",
        ],
      },
      {
        title: "7. International data transfers",
        paragraphs: [
          "Some providers may process data in jurisdictions different from your country. In such cases, we seek reasonable contractual and technical safeguards to maintain an adequate level of data protection.",
        ],
      },
      {
        title: "8. Data retention",
        paragraphs: [
          "We retain your data while your account is active or as needed to operate Matchpoint, resolve disputes, prevent abuse, and comply with legal or regulatory obligations. Data is deleted or anonymized when appropriate.",
        ],
      },
      {
        title: "9. Security",
        paragraphs: [
          "We apply reasonable technical and organizational measures to protect data against unauthorized access, alteration, loss, or disclosure. No system is fully infallible, but we continuously review and improve controls.",
        ],
      },
      {
        title: "10. Children",
        paragraphs: [
          "Matchpoint is not directed to children under 13. If we detect child data without valid consent, we may restrict or remove the account and related data.",
        ],
      },
      {
        title: "11. Your rights",
        paragraphs: [
          `You may request access, rectification, update, or deletion of your data, and withdraw consent when applicable, by contacting: ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "12. Account deletion",
        paragraphs: [
          "You may request deletion of your account and associated data through the contact channels below. Minimal operational evidence may be temporarily retained for legal or security reasons.",
        ],
      },
      {
        title: "13. Policy changes",
        paragraphs: [
          "We may update this policy to reflect legal, technical, or product changes. The current version will always be published at this URL:",
        ],
      },
    ],
    policyUrl: POLICY_URL_EN,
    contactTitle: "14. Contact",
    websiteLabel: "Website:",
    emailLabel: "Email:",
    deleteAccountCta: "How to delete your account",
    otherLanguage: { label: "Español", href: PRIVACY_PATH.es },
  },
};

const EMAIL_SUBJECT = "Delete Matchpoint account";

export const deleteAccountContent: Record<Locale, DeleteAccountContent> = {
  es: {
    metaTitle: "Eliminar tu cuenta de Matchpoint",
    metaDescription:
      "Solicitá la eliminación de tu cuenta y datos personales en Matchpoint. Te explicamos qué se borra y en cuánto tiempo.",
    title: "Eliminar cuenta",
    lastUpdated: "Última actualización: 01/12/2026",
    intro:
      "Esta página explica cómo solicitar la eliminación de tu cuenta de Matchpoint y de los datos asociados.",
    quickActionText: "Para acelerar el proceso, podés iniciar la solicitud directamente por email:",
    emailCta: "Solicitar eliminación por email",
    emailSubject: EMAIL_SUBJECT,
    privacyCta: "Ver política de privacidad",
    sections: [
      {
        title: "1. Cómo solicitar la eliminación de cuenta",
        ordered: true,
        items: [
          `Enviá un email a: ${CONTACT_EMAIL}`,
          `Asunto del email: ${EMAIL_SUBJECT}`,
          "Incluí el correo con el que te registraste en Matchpoint.",
          "Recibirás confirmación de recepción y estado de la solicitud.",
        ],
      },
      {
        title: "2. Datos que se eliminan",
        items: [
          "Cuenta de usuario y perfil asociado (nombre visible, preferencias y datos opcionales de perfil).",
          "Vínculos de participación en torneos y equipos creados por esa cuenta, cuando aplique.",
          "Tokens de sesión y datos operativos asociados a la cuenta.",
        ],
      },
      {
        title: "3. Datos que pueden conservarse temporalmente",
        items: [
          "Registros técnicos mínimos de seguridad y prevención de fraude.",
          "Evidencias necesarias para cumplimiento legal o resolución de disputas.",
        ],
        paragraphs: [
          "Período de retención adicional: hasta 90 días, salvo que una norma aplicable exija un plazo mayor.",
        ],
      },
      {
        title: "4. Eliminación parcial de datos (sin eliminar la cuenta)",
        paragraphs: [
          "Sí, podés solicitar eliminación parcial de ciertos datos escribiendo al mismo email e indicando claramente qué información querés borrar o corregir.",
        ],
      },
    ],
    contactTitle: "5. Contacto",
    websiteLabel: "Sitio web:",
    emailLabel: "Email:",
    otherLanguage: { label: "English", href: DELETE_ACCOUNT_PATH.en },
  },
  en: {
    metaTitle: "Delete your Matchpoint account",
    metaDescription:
      "Request the deletion of your Matchpoint account and personal data. Learn what gets deleted and how long it takes.",
    title: "Account deletion",
    lastUpdated: "Last updated: December 1, 2026",
    intro:
      "This page explains how to request deletion of your Matchpoint account and associated data.",
    quickActionText: "To speed up the process, you can start the request directly by email:",
    emailCta: "Request deletion by email",
    emailSubject: EMAIL_SUBJECT,
    privacyCta: "View privacy policy",
    sections: [
      {
        title: "1. How to request account deletion",
        ordered: true,
        items: [
          `Send an email to: ${CONTACT_EMAIL}`,
          `Email subject: ${EMAIL_SUBJECT}`,
          "Include the email address used to register in Matchpoint.",
          "You will receive confirmation of receipt and request status.",
        ],
      },
      {
        title: "2. Data that will be deleted",
        items: [
          "User account and associated profile (display name, preferences, and optional profile data).",
          "Participation links in tournaments and teams created by that account, when applicable.",
          "Session tokens and operational data associated with the account.",
        ],
      },
      {
        title: "3. Data that may be temporarily retained",
        items: [
          "Minimum technical logs for security and fraud prevention.",
          "Evidence required for legal compliance or dispute resolution.",
        ],
        paragraphs: [
          "Additional retention period: up to 90 days, unless a longer period is required by applicable law.",
        ],
      },
      {
        title: "4. Partial data deletion (without deleting the account)",
        paragraphs: [
          "Yes, you may request partial deletion of specific data by emailing the same address and clearly indicating what information you want deleted or corrected.",
        ],
      },
    ],
    contactTitle: "5. Contact",
    websiteLabel: "Website:",
    emailLabel: "Email:",
    otherLanguage: { label: "Español", href: DELETE_ACCOUNT_PATH.es },
  },
};
