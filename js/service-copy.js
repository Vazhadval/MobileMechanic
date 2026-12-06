(function () {
  const copy = {
    "services-intro": {
      en: "Mobile auto repair and maintenance may be available at your location, depending on vehicle compatibility, requested work, safe access, and working conditions. Call to confirm.",
      es: "La reparación y el mantenimiento móvil pueden estar disponibles en su ubicación según la compatibilidad del vehículo, el trabajo solicitado, el acceso y las condiciones seguras de trabajo. Llame para confirmar."
    },
    "diagnostics-service-description": {
      en: "Mobile diagnostics may include a scan and targeted initial checks, depending on the vehicle and conditions. A code alone does not identify a failed part.",
      es: "El diagnóstico móvil puede incluir un escaneo y revisiones iniciales específicas, según el vehículo y las condiciones. Un código por sí solo no identifica una pieza averiada."
    },
    "diagnostics-details-link": { en: "Diagnostics details", es: "Detalles del diagnóstico" },
    "repair-service-description": {
      en: "Brake, belt, alternator, starter, sensor, and suspension repairs may be available at your location, depending on the vehicle, parts, diagnosis, and safe working conditions.",
      es: "Las reparaciones de frenos, correas, alternadores, motores de arranque, sensores y suspensión pueden estar disponibles en su ubicación según el vehículo, las piezas, el diagnóstico y las condiciones seguras de trabajo."
    },
    "ppi-service-description": {
      en: "Seller-location inspections may be available subject to access, scope, and availability. Call to discuss the details before booking.",
      es: "Las inspecciones en la ubicación del vendedor pueden estar disponibles según el acceso, el alcance y la disponibilidad. Llame para consultar los detalles antes de reservar."
    },
    "ppi-details-link": { en: "Inspection details", es: "Detalles de la inspección" },
    "estimate-how-it-works": {
      en: "Before work, we provide a written, itemized estimate for parts, labor, and any applicable travel. We begin only after your approval; any added work is quoted and approved before proceeding.",
      es: "Antes de comenzar, proporcionamos un presupuesto escrito y detallado de piezas, mano de obra y cualquier costo de traslado aplicable. Solo comenzamos después de su aprobación; cualquier trabajo adicional se cotiza y se aprueba antes de continuar."
    },
    "diagnostics-price-description": {
      en: "Review symptoms, scan and targeted initial checks as applicable; additional testing is quoted before proceeding.",
      es: "Revisión de síntomas, escaneo y revisiones iniciales específicas según corresponda; las pruebas adicionales se cotizan antes de continuar."
    },
    "ppi-price-description": {
      en: "Seller-location visit, subject to access. Discuss inspection scope and availability before booking.",
      es: "Visita en la ubicación del vendedor, sujeta al acceso. Consulte el alcance y la disponibilidad antes de reservar."
    },
    "jump-start-price-description": {
      en: "Jump-start attempt, subject to vehicle fitment, access, and safe working conditions. Battery replacement is separate.",
      es: "Intento de arranque auxiliar, sujeto a la compatibilidad del vehículo, el acceso y las condiciones seguras de trabajo. El reemplazo de la batería es aparte."
    },
    "oil-price-description": {
      en: "Standard filter and up to 5 quarts of full synthetic oil for eligible vehicles; service is subject to vehicle fitment, access, and safe working conditions.",
      es: "Filtro estándar y hasta 5 cuartos de aceite totalmente sintético para vehículos compatibles; el servicio depende de la compatibilidad del vehículo, el acceso y las condiciones seguras de trabajo."
    },
    "pricing-terms-extra": {
      en: "Prices shown are starting rates. Longer trips, after-hours service, vehicle-specific requirements, or additional work may change the total. Any additional cost is quoted and confirmed before dispatch; added work requires your approval before it begins.",
      es: "Los precios indicados son iniciales. Los viajes más largos, el servicio fuera del horario diurno, los requisitos específicos del vehículo o el trabajo adicional pueden cambiar el total. Todo costo adicional se cotiza y confirma antes del despacho; el trabajo adicional requiere su aprobación antes de comenzar."
    },
    "faq-prepare-question": { en: "What should I prepare before my visit?", es: "¿Qué debo preparar antes de la visita?" },
    "faq-prepare-answer": {
      en: "Share your vehicle's year, make, and model; describe the symptoms; and provide the service location. Please arrange permission and vehicle/key access, plus a safe, level work area. If the job cannot be done safely there, we will discuss next steps before proceeding.",
      es: "Comparta el año, la marca y el modelo de su vehículo; describa los síntomas e indique la ubicación del servicio. Coordine el permiso y el acceso al vehículo y las llaves, además de un área de trabajo segura y nivelada. Si el trabajo no puede realizarse allí de forma segura, hablaremos de los próximos pasos antes de continuar."
    },
    "faq-estimate-question": { en: "How are estimates and added work handled?", es: "¿Cómo se manejan los presupuestos y el trabajo adicional?" },
    "faq-estimate-answer": {
      en: "Before work, we provide a written, itemized estimate for parts, labor, and any applicable travel. We begin only after you approve it. If additional work is recommended, we explain and quote it and get your approval before proceeding.",
      es: "Antes de comenzar, proporcionamos un presupuesto escrito y detallado de piezas, mano de obra y cualquier costo de traslado aplicable. Solo comenzamos después de que lo apruebe. Si recomendamos trabajo adicional, se lo explicamos, lo cotizamos y obtenemos su aprobación antes de continuar."
    },
    "faq-parts-question": { en: "Can you use parts I provide?", es: "¿Pueden usar las piezas que yo proporcione?" },
    "faq-parts-answer": {
      en: "We discuss parts options and vehicle fitment before work. Availability depends on the vehicle and repair; call to discuss parts, including any you may have. Customer-supplied parts are not guaranteed to be accepted or installed.",
      es: "Hablamos sobre las opciones de piezas y su compatibilidad con el vehículo antes de trabajar. La disponibilidad depende del vehículo y la reparación; llame para consultar las piezas, incluidas las que usted tenga. No se garantiza que aceptemos o instalemos piezas proporcionadas por el cliente."
    },
    "faq-access-question": { en: "Do I need to be present?", es: "¿Tengo que estar presente?" },
    "faq-access-answer": {
      en: "Call ahead to arrange permission, vehicle and key access, and any handoff. We need authorization before working on the vehicle.",
      es: "Llame con anticipación para coordinar el permiso, el acceso al vehículo y las llaves, y cualquier entrega. Necesitamos autorización antes de trabajar en el vehículo."
    },
    "faq-followup-question": {
      en: "What if the same issue returns or I need to reschedule?",
      es: "¿Qué hago si vuelve el mismo problema o necesito cambiar la cita?"
    },
    "faq-followup-answer": {
      en: "If the same issue returns, call with your invoice details so we can review the work. If you need to change your appointment, call promptly to reschedule.",
      es: "Si vuelve el mismo problema, llame con los datos de la factura para que podamos revisar el trabajo. Si necesita cambiar la cita, llame lo antes posible para reprogramarla."
    },
    "faq-onsite-question": { en: "Can every job be completed at my location?", es: "¿Se puede completar todo trabajo en mi ubicación?" },
    "faq-onsite-answer": {
      en: "Not always. Service depends on vehicle compatibility, access, and safe working conditions. If a job cannot safely be done there, we will discuss next steps with you.",
      es: "No siempre. El servicio depende de la compatibilidad del vehículo, el acceso y las condiciones seguras de trabajo. Si un trabajo no puede realizarse allí de forma segura, hablaremos con usted sobre los próximos pasos."
    },
    "choose-language": { en: "Choose language", es: "Elegir idioma" },
    "home-link": { en: "DFW AutoTech home", es: "Inicio de DFW AutoTech" },
    "back-to-services": { en: "Back to services", es: "Volver a los servicios" },
    "call-phone": { en: "Call (332) 256-1931", es: "Llame al (332) 256-1931" },
    "diagnostics-page-title": { en: "DFW AutoTech | Mobile Diagnostics", es: "DFW AutoTech | Diagnóstico móvil" },
    "diagnostics-meta": {
      en: "Learn about DFW AutoTech mobile diagnostics, starting at $119. Call to discuss symptoms, vehicle fitment, and availability.",
      es: "Conozca el diagnóstico móvil de DFW AutoTech, desde $119. Llame para hablar sobre los síntomas, la compatibilidad del vehículo y la disponibilidad."
    },
    "diagnostics-eyebrow": { en: "Service details", es: "Detalles del servicio" },
    "diagnostics-heading": { en: "Mobile diagnostics", es: "Diagnóstico móvil" },
    "diagnostics-intro": {
      en: "From $119. Call to discuss symptoms, vehicle details, location, and availability. On-site service depends on vehicle compatibility, access, and safe working conditions.",
      es: "Desde $119. Llame para hablar sobre los síntomas, los datos del vehículo, la ubicación y la disponibilidad. El servicio en su ubicación depende de la compatibilidad del vehículo, el acceso y las condiciones seguras de trabajo."
    },
    "diagnostics-scope-heading": { en: "What the initial visit may include", es: "Qué puede incluir la visita inicial" },
    "diagnostics-scope-symptoms": {
      en: "Review of the symptoms and vehicle information you provide.",
      es: "Revisión de los síntomas y la información del vehículo que proporcione."
    },
    "diagnostics-scope-checks": {
      en: "A scan and targeted initial checks as applicable to the vehicle and conditions.",
      es: "Un escaneo y revisiones iniciales específicas según el vehículo y las condiciones."
    },
    "diagnostics-scope-findings": {
      en: "An explanation of findings and a quote for any additional testing before proceeding.",
      es: "Una explicación de los hallazgos y un presupuesto para cualquier prueba adicional antes de continuar."
    },
    "diagnostics-code-note": {
      en: "Diagnostic trouble codes are clues; a code alone does not establish which part has failed.",
      es: "Los códigos de diagnóstico son indicios; por sí solo, un código no determina qué pieza ha fallado."
    },
    "diagnostics-call-copy": {
      en: "Call to discuss your vehicle, symptoms, and availability.",
      es: "Llame para hablar sobre su vehículo, los síntomas y la disponibilidad."
    },
    "ppi-page-title": { en: "DFW AutoTech | Pre-Purchase Inspection", es: "DFW AutoTech | Inspección antes de la compra" },
    "ppi-meta": {
      en: "Learn about DFW AutoTech pre-purchase inspections, starting at $159. Call to discuss inspection scope and availability.",
      es: "Conozca las inspecciones de DFW AutoTech antes de la compra, desde $159. Llame para hablar sobre el alcance y la disponibilidad."
    },
    "ppi-eyebrow": { en: "Service details", es: "Detalles del servicio" },
    "ppi-heading": { en: "Pre-purchase inspection", es: "Inspección antes de la compra" },
    "ppi-intro": {
      en: "From $159. Call to discuss inspection scope and availability before booking. A seller-location visit is subject to access and seller approval.",
      es: "Desde $159. Llame para hablar sobre el alcance y la disponibilidad antes de reservar. La visita en la ubicación del vendedor depende del acceso y la autorización del vendedor."
    },
    "ppi-scope-heading": { en: "Inspection scope", es: "Alcance de la inspección" },
    "ppi-scope-intro": {
      en: "Depending on access and conditions, the inspection may cover:",
      es: "Según el acceso y las condiciones, la inspección puede incluir:"
    },
    "ppi-visible-condition": { en: "Visible vehicle condition.", es: "El estado visible del vehículo." },
    "ppi-warning-lights": { en: "Warning lights.", es: "Las luces de advertencia." },
    "ppi-accessible-items": { en: "Accessible mechanical items.", es: "Los componentes mecánicos accesibles." },
    "ppi-findings-summary": { en: "A summary of findings.", es: "Un resumen de los hallazgos." },
    "ppi-limits-heading": { en: "Access and limitations", es: "Acceso y limitaciones" },
    "ppi-test-drive": {
      en: "A test drive is subject to seller permission and safe, legal conditions.",
      es: "Una prueba de manejo depende del permiso del vendedor y de condiciones seguras y legales."
    },
    "ppi-no-disassembly": { en: "No disassembly is included.", es: "No se incluye el desmontaje de piezas." },
    "ppi-hidden-defects": {
      en: "Hidden defects may not be visible, and future failures cannot be guaranteed against.",
      es: "Es posible que los defectos ocultos no sean visibles y no se puede garantizar que no ocurran fallas futuras."
    },
    "ppi-call-copy": {
      en: "Call to discuss scope, seller access, and availability before booking.",
      es: "Llame para hablar sobre el alcance, el acceso del vendedor y la disponibilidad antes de reservar."
    }
  };

  function applyLanguage(language) {
    const selected = language === "es" ? "es" : "en";
    document.documentElement.lang = selected;

    document.querySelectorAll("[data-copy-key]").forEach((element) => {
      const translations = copy[element.dataset.copyKey];
      if (!translations) return;
      const value = translations[selected];
      if (element instanceof HTMLMetaElement) {
        element.setAttribute("content", value);
      } else {
        element.textContent = value;
      }
    });

    document.querySelectorAll("[data-copy-aria-key]").forEach((element) => {
      const translations = copy[element.dataset.copyAriaKey];
      if (translations) element.setAttribute("aria-label", translations[selected]);
    });

    document.querySelectorAll(".language-option").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === selected));
    });
  }

  // Keep the selected language when following links between the three site pages.
  const buttons = document.querySelectorAll(".language-option");
  function updateServiceLinks(language) {
    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      const match = href.match(/^(index|mobile-diagnostics|pre-purchase-inspection)\.html(?:\?lang=es)?(#[^\s]*)?$/);
      if (!match) return;
      link.setAttribute("href", match[1] + ".html" + (language === "es" ? "?lang=es" : "") + (match[2] || ""));
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.language;
      applyLanguage(language);
      updateServiceLinks(language);
      const url = new URL(window.location.href);
      if (language === "es") url.searchParams.set("lang", "es");
      else url.searchParams.delete("lang");
      if (url.href !== window.location.href) {
        try { window.history.replaceState(window.history.state, "", url.href); }
        catch { /* Navigation links still carry the language for local file previews. */ }
      }
    });
  });

  if (new URLSearchParams(window.location.search).get("lang") === "es") {
    document.querySelector('.language-option[data-language="es"]')?.click();
  } else {
    applyLanguage(document.documentElement.lang);
    updateServiceLinks(document.documentElement.lang);
  }
})();
