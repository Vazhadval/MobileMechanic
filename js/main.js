(function () {
  const translations = {
    "Starting prices for common services": "Precios iniciales de servicios comunes",
    "Daytime visits within 15 road miles of The Colony include the trip.": "Las visitas diurnas dentro de 15 millas por carretera desde The Colony incluyen el desplazamiento.",
    "Prices shown are starting rates. Longer trips, after-hours visits, vehicle requirements, or extra work can change the total. We confirm the price before dispatch.": "Los precios indicados son iniciales. La distancia, las visitas fuera del horario diurno, los requisitos del vehículo o el trabajo adicional pueden cambiar el total. Confirmamos el precio antes de salir.",
    "Call with your ZIP code and vehicle details for a quote.": "Llame con su código postal y los datos de su vehículo para pedir un presupuesto.",
    "Mobile diagnostics": "Diagnóstico a domicilio",
    "From $119": "Desde $119",
    "Includes an on-site assessment and up to 45 minutes of initial testing.": "Incluye evaluación en el lugar y hasta 45 minutos de pruebas iniciales.",
    "Pre-purchase inspection": "Inspección antes de la compra",
    "From $159": "Desde $159",
    "Includes a visual condition check and a short written summary.": "Incluye una revisión visual del estado del vehículo y un resumen por escrito.",
    "Battery jump start": "Arranque auxiliar",
    "From $79": "Desde $79",
    "Includes an on-site jump start attempt. Battery replacement is separate.": "Incluye un intento de arranque en el lugar. El reemplazo de la batería se cobra aparte.",
    "Full synthetic oil change": "Cambio de aceite totalmente sintético",
    "Includes a standard filter and up to 5 quarts of full synthetic oil for eligible vehicles.": "Incluye un filtro estándar y hasta 5 cuartos de aceite totalmente sintético para vehículos compatibles.",
    "dfwautotech.com home": "Inicio de dfwautotech.com",
    "Choose language": "Elegir idioma",
    "Toggle navigation": "Abrir o cerrar navegación",
    "Main navigation": "Navegación principal",
    "Services": "Servicios",
    "How It Works": "Cómo funciona",
    "Pricing": "Presupuestos",
    "Estimates": "Presupuestos",
    "Service Areas": "Zonas de servicio",
    "FAQ": "Preguntas frecuentes",
    "Call Now": "Llamar ahora",
    "Dallas–Fort Worth · Call to confirm availability": "Dallas–Fort Worth · Llame para confirmar disponibilidad",
    "View Services": "Ver servicios",
    "Mobile": "Móvil",
    "On-site service": "Servicio en su ubicación",
    "Call to check coverage": "Llame para consultar cobertura",
    "By phone": "Por teléfono",
    "Confirm availability": "Confirme disponibilidad",
    "Mobile mechanic": "Mecánica móvil",
    "DFW service area": "Área de servicio DFW",
    "Mobile service": "Servicio móvil",
    "FORT WORTH": "FORT WORTH",
    "DALLAS": "DALLAS",
    "Repairs at your location": "Reparaciones donde usted esté",
    "Home, work, or roadside": "En casa, en el trabajo o en carretera",
    "Mobile mechanic in Dallas–Fort Worth": "Mecánico móvil en Dallas–Fort Worth",
    "Mobile auto repair at your location. Call to discuss your vehicle and confirm service for your address.": "Reparación móvil de autos en su ubicación. Llame para hablar sobre su vehículo y confirmar el servicio en su dirección.",
    "Call (332) 256-1931": "Llame al (332) 256-1931",
    "Call (332) 256-1931 instead": "Llame al (332) 256-1931",
    "Call to confirm availability": "Llame para confirmar disponibilidad",
    "Call to confirm service": "Llame para confirmar el servicio",
    "Call to discuss": "Llame para consultar",
    "Dallas skyline photo by Matthew T Rader": "Foto del horizonte de Dallas por Matthew T Rader",
    "What we do": "Nuestros servicios",
    "Our Mobile Services": "Nuestros servicios móviles",
    "Mobile auto repair and maintenance. Call to confirm service availability and vehicle compatibility.": "Reparación y mantenimiento móvil de autos. Llame para confirmar la disponibilidad y compatibilidad con su vehículo.",
    "Engine Diagnostics": "Diagnóstico del motor",
    "Full computer scan to read fault codes and pinpoint problems before you spend a dime on repairs.": "Escaneo computarizado para leer códigos de falla e identificar el problema antes de realizar reparaciones.",
    "General Repairs": "Reparaciones generales",
    "Brakes, belts, alternators, starters, sensors, and suspension parts fixed on the spot.": "Reparación de frenos, correas, alternadores, motores de arranque, sensores y suspensión en el lugar.",
    "Oil & Fluid Service": "Servicio de aceite y fluidos",
    "Oil and filter changes, coolant, brake fluid, transmission fluid, and top-ups.": "Cambio de aceite y filtro, refrigerante, líquido de frenos, fluido de transmisión y rellenos.",
    "Battery Service": "Servicio de batería",
    "Battery testing, jump starts, and replacement. Call to confirm availability and vehicle fitment.": "Pruebas de batería, arranque con cables y reemplazo. Llame para confirmar la disponibilidad y compatibilidad.",
    "Tire Service": "Servicio de llantas",
    "Tire pressure checks and tire pressure monitoring system (TPMS) sensor programming.": "Revisión de la presión de las llantas y programación de sensores del sistema de monitoreo de presión (TPMS).",
    "Roadside Assistance": "Asistencia en carretera",
    "Emergency help for breakdowns, lockouts, dead batteries, and fuel delivery.": "Ayuda de emergencia por averías, llaves dentro del auto, batería descargada y entrega de combustible.",
    "Vehicle Lockout Assistance": "Asistencia para apertura de vehículos",
    "Car Keys & Key Fobs": "Llaves y controles de auto",
    "Key fob battery replacement; spare and replacement keys; key fob, transponder, and supported smart-key programming; lost-key replacement; and vehicle compatibility checks. Availability depends on vehicle make, model, and year. Proof of authorization is required.": "Cambio de batería del control; llaves duplicadas o de reemplazo; programación de controles, llaves con transponder y llaves inteligentes compatibles; reemplazo de llaves perdidas; y verificación de compatibilidad. La disponibilidad depende de la marca, el modelo y el año. Se requiere comprobar autorización sobre el vehículo.",
    "A/C & Heating": "Aire acondicionado y calefacción",
    "Refrigerant recharge, leak detection, and heater core and blower motor repair.": "Recarga de refrigerante, detección de fugas y reparación del núcleo de calefacción y del ventilador.",
    "Pre-Purchase Inspection": "Inspección antes de la compra",
    "Pre-purchase vehicle inspection. Call to discuss the inspection scope and available findings.": "Inspección del vehículo antes de la compra. Llame para consultar el alcance y los resultados disponibles.",
    "Simple process": "Un proceso sencillo",
    "How It Works": "Cómo funciona",
    "Call to discuss your vehicle, service needs, and availability.": "Llame para hablar sobre su vehículo, el servicio que necesita y la disponibilidad.",
    "Call to get started": "Llame para comenzar",
    "Tell us about your vehicle and the service you need.": "Cuéntenos sobre su vehículo y el servicio que necesita.",
    "Check availability": "Consulte la disponibilidad",
    "Confirm service for your address and discuss timing by phone.": "Confirme por teléfono si hay servicio para su dirección y consulte los horarios disponibles.",
    "Review the estimate": "Revise el presupuesto",
    "Discuss the service and estimate before deciding how to proceed.": "Hable sobre el servicio y el presupuesto antes de decidir cómo continuar.",
    "Arrange your service": "Coordine el servicio",
    "Call to confirm next steps for your vehicle and location.": "Llame para confirmar los próximos pasos según su vehículo y ubicación.",
    "Transparent pricing": "Precios transparentes",
    "Service estimates": "Presupuestos de servicio",
    "Discuss an estimate": "Consulte un presupuesto",
    "Call with your vehicle and service details to discuss an estimate. Cost depends on the vehicle and work requested.": "Llame con los datos de su vehículo y servicio para consultar un presupuesto. El costo depende del vehículo y del trabajo solicitado.",
    "Ask about the service and estimate before deciding how to proceed.": "Consulte sobre el servicio y el presupuesto antes de decidir cómo continuar.",
    "Diagnostic": "Diagnóstico",
    "Starting price": "Precio inicial",
    "Full computer scan": "Escaneo computarizado completo",
    "Written findings report": "Informe escrito de resultados",
    "Repair quote included": "Incluye presupuesto de reparación",
    "Most popular": "Más solicitado",
    "Standard Service": "Servicio estándar",
    "Oil change + inspection": "Cambio de aceite e inspección",
    "Oil & filter change": "Cambio de aceite y filtro",
    "Multi-point inspection": "Inspección multipunto",
    "Fluid top-up": "Relleno de fluidos",
    "Tire pressure check": "Revisión de presión de llantas",
    "Roadside Call-Out": "Servicio en carretera",
    "Dispatch fee": "Cargo de visita",
    "Jump start or battery swap": "Arranque con cables o cambio de batería",
    "Fuel delivery": "Entrega de combustible",
    "Transparent pricing": "Precios transparentes",
    "Parts and labor are quoted separately. Prices vary by vehicle make and model.": "Los repuestos y la mano de obra se cotizan por separado. Los precios varían según la marca y el modelo del vehículo.",
    "Service availability": "Disponibilidad del servicio",
    "Check service for your address": "Consulte si hay servicio para su dirección",
    "Dallas, North DFW, and Mid-Cities / Fort Worth are geographic reference points, not guaranteed coverage. Call to confirm availability at your specific address.": "Dallas, North DFW y Mid-Cities / Fort Worth son referencias geográficas, no una garantía de cobertura. Llame para confirmar disponibilidad en su dirección específica.",
    "Dallas": "Dallas",
    "North DFW": "Norte de DFW",
    "Mid-Cities / Fort Worth": "Mid-Cities / Fort Worth",
    "Address-specific availability must be confirmed by phone.": "La disponibilidad para su dirección debe confirmarse por teléfono.",
    "Call to confirm whether mobile service is available at your location. Coverage and availability are confirmed by phone.": "Llame para confirmar si hay servicio móvil en su ubicación. La cobertura y la disponibilidad se confirman por teléfono.",
    "Check availability": "Consulte la disponibilidad",
    "How do I check availability?": "¿Cómo consulto la disponibilidad?",
    "Call (332) 256-1931 with your address and vehicle details to ask about current service availability.": "Llame al (332) 256-1931 con su dirección y los datos del vehículo para consultar la disponibilidad actual.",
    "Call (332) 256-1931 with your address to confirm whether service is available at your location.": "Llame al (332) 256-1931 con su dirección para confirmar si hay servicio disponible en su ubicación.",
    "Questions": "Preguntas",
    "Frequently Asked": "Preguntas frecuentes",
    "What areas do you cover?": "¿Qué zonas cubren?",
    "Can I ask about parts?": "¿Puedo consultar sobre los repuestos?",
    "Parts options depend on the vehicle and repair. Call to discuss them before service.": "Las opciones de repuestos dependen del vehículo y la reparación. Llame para consultarlas antes del servicio.",
    "Do I need to be present?": "¿Tengo que estar presente?",
    "Please call to discuss access to the vehicle and handoff arrangements before service.": "Llame para coordinar el acceso y la entrega del vehículo antes del servicio.",
    "Call is the fastest way to reach us": "La llamada es la forma más directa de contactarnos",
    "Call to discuss your service": "Llame para hablar sobre su servicio",
    "Call to confirm availability for your address, discuss your vehicle, and ask about an estimate. The optional online request form is disabled until a booking endpoint is configured.": "Llame para confirmar la disponibilidad en su dirección, hablar sobre su vehículo y consultar un presupuesto. El formulario opcional está desactivado hasta que se configure un servicio de recepción.",
    "Phone:": "Teléfono:",
    "Service area:": "Área de servicio:",
    "Call to confirm for your address": "Llame para confirmar en su dirección",
    "Optional service request — not an appointment confirmation.": "Solicitud de servicio opcional; no confirma una cita.",
    "Full name": "Nombre completo",
    "Your name": "Su nombre",
    "Phone": "Teléfono",
    "Your phone number": "Su número de teléfono",
    "Unlisted make": "Marca no incluida",
    "Enter vehicle make": "Escriba la marca del vehículo",
    "Vehicle make": "Marca del vehículo",
    "Select make": "Seleccione la marca",
    "Vehicle model": "Modelo del vehículo",
    "Select year first": "Seleccione primero el año",
    "Select year and make first": "Seleccione primero el año y la marca",
    "Select model": "Seleccione el modelo",
    "Unlisted model / engine badge": "Modelo o insignia del motor no incluido",
    "Enter vehicle model or engine badge": "Escriba el modelo o la insignia del motor",
    "Trim / variant (optional)": "Versión / variante (opcional)",
    "Select year, make, and model first": "Seleccione primero el año, la marca y el modelo",
    "Select trim / variant": "Seleccione versión / variante",
    "No listed trims for this vehicle; add details below": "No hay versiones para este vehículo; agregue los detalles abajo",
    "Vehicle lists are provided by NHTSA vPIC and may be unavailable or incomplete. If a list does not load or your vehicle is not listed, choose Other / Not Listed and enter the make and model manually. Trim and fuel details are optional; verify any suggested fuel type.": "Las listas de vehículos provienen de NHTSA vPIC y pueden no estar disponibles o estar incompletas. Si no carga una lista o su vehículo no aparece, elija Otro / No aparece en la lista e ingrese la marca y el modelo manualmente. La versión y el combustible son opcionales; verifique cualquier sugerencia de combustible.",
    "Body type (optional)": "Tipo de carrocería (opcional)",
    "Select body type": "Seleccione el tipo de carrocería",
    "Fuel type (optional)": "Tipo de combustible (opcional)",
    "Select fuel type": "Seleccione el tipo de combustible",
    "Other / Not Listed": "Otro / No aparece en la lista",
    "Not sure": "No estoy seguro",
    "Sedan": "Sedán",
    "Coupe": "Coupé",
    "Hatchback": "Hatchback",
    "Wagon": "Familiar",
    "SUV": "SUV",
    "Crossover": "Crossover",
    "Minivan": "Miniván",
    "Pickup": "Pickup",
    "Gasoline": "Gasolina",
    "Diesel": "Diésel",
    "Hybrid": "Híbrido",
    "Plug-in hybrid": "Híbrido enchufable",
    "Electric": "Eléctrico",
    "Flex-fuel (E85)": "Combustible flexible (E85)",
    "Luxury Line": "Línea Luxury",
    "Sport Line": "Línea Sport",
    "M Sport Package": "Paquete M Sport",
    "M Sport": "M Sport",
    "xDrive": "xDrive",
    "sDrive": "sDrive",
    "Convertible": "Convertible",
    "Gran Coupe": "Gran Coupe",
    "Gran Coupe xDrive": "Gran Coupe xDrive",
    "Gran Coupe AWD": "Gran Coupe AWD",
    "Rear-Wheel Drive": "Tracción trasera",
    "Front-Wheel Drive": "Tracción delantera",
    "All-Wheel Drive": "Tracción integral",
    "EcoBoost": "EcoBoost",
    "GT": "GT",
    "Mach-E": "Mach-E",
    "Select": "Select",
    "Premium": "Premium",
    "California Route 1": "California Route 1",
    "GT Performance": "GT Performance",
    "Vehicle year": "Año del vehículo",
    "Select year": "Seleccione el año",
    "Loading vehicle makes...": "Cargando marcas de vehículos...",
    "Loading models...": "Cargando modelos...",
    "Could not load vehicle data from NHTSA. Refresh the page to retry, or choose Other / Not Listed.": "No se pudo cargar la lista de vehículos. Puede elegir Otro / No aparece en la lista e ingresar la marca y el modelo manualmente.",
    "Could not load vehicle models from NHTSA. Choose Other / Not Listed and enter the model manually.": "No se pudo cargar la lista de modelos. Elija Otro / No aparece en la lista e ingrese el modelo manualmente.",
    "Preferred date": "Fecha preferida",
    "Service needed": "Servicio solicitado",
    "Select a service": "Seleccione un servicio",
    "Preferred date (request only)": "Fecha preferida (solo solicitud)",
    "Tire Pressure Check": "Revisión de presión de llantas",
    "TPMS Sensor Programming": "Programación de sensor TPMS",
    "Key Fob Battery Replacement": "Cambio de batería del control",
    "Spare or Replacement Car Key": "Duplicado o reemplazo de llave",
    "Key Fob Programming": "Programación de control",
    "Transponder Key Programming": "Programación de llave con transponder",
    "Smart Key Programming (Supported Vehicles)": "Programación de llave inteligente (vehículos compatibles)",
    "Lost Car Key Replacement": "Reemplazo de llave perdida",
    "Key and Vehicle Compatibility Check": "Verificación de compatibilidad de llave y vehículo",
    "Location & details": "Ubicación y detalles",
    "DFW service address, unlisted vehicle details, what's wrong, any warning lights...": "Su dirección, detalles del vehículo, problema y luces de advertencia...",
    "Online request unavailable": "Solicitud en línea no disponible",
    "Send service request": "Enviar solicitud de servicio",
    "Sending request...": "Enviando solicitud...",
    "Online service requests are unavailable until a booking endpoint is configured. Call (332) 256-1931 instead.": "Las solicitudes en línea no están disponibles hasta configurar un servicio de recepción. Llame al (332) 256-1931.",
    "The booking endpoint is invalid. Online requests are disabled. Call (332) 256-1931 instead.": "La dirección del servicio de recepción no es válida. Las solicitudes en línea están desactivadas. Llame al (332) 256-1931.",
    "Please fill in all required fields.": "Complete todos los campos obligatorios.",
    "Please enter a valid phone number.": "Ingrese un número de teléfono válido.",
    "Unable to send your request right now. Please call (332) 256-1931.": "No se pudo enviar su solicitud. Llame al (332) 256-1931.",
    "The service could not confirm receipt. No appointment has been made. Please call (332) 256-1931.": "El servicio no pudo confirmar la recepción. No se ha programado ninguna cita. Llame al (332) 256-1931.",
    "Request received by the service provider. This is not an appointment confirmation. Call (332) 256-1931 to confirm availability and timing.": "El proveedor recibió la solicitud. Esto no confirma una cita. Llame al (332) 256-1931 para confirmar disponibilidad y horario.",
    "Request failed. Please review your details or call (332) 256-1931.": "No se pudo enviar la solicitud. Revise sus datos o llame al (332) 256-1931.",
    "Professional car repair, delivered to your door.": "Reparación profesional de autos hasta su puerta.",
    "Quick links": "Enlaces rápidos",
    "Contact": "Contacto",
    "dfwautotech.com. All rights reserved.": "dfwautotech.com. Todos los derechos reservados.",
    "Automated support chat": "Chat de soporte automatizado",
    "dfwautotech.com Support": "Soporte de dfwautotech.com",
    "Automated FAQ assistant": "Asistente automático de preguntas frecuentes",
    "Close support chat": "Cerrar chat de soporte",
    "This chat uses preset answers only. Messages are not sent to a person. Call (332) 256-1931 for personal help.": "Este chat solo usa respuestas predefinidas. Los mensajes no se envían a una persona. Llame al (332) 256-1931 para recibir ayuda personal.",
    "Suggested questions": "Preguntas sugeridas",
    "What areas do you serve?": "¿Qué zonas cubren?",
    "What key services do you offer?": "¿Qué servicios de llaves ofrecen?",
    "Talk to a mechanic": "Hablar con un mecánico",
    "Type your question": "Escriba su pregunta",
    "Type your question...": "Escriba su pregunta...",
    "Send": "Enviar",
    "Open support chat": "Abrir chat de soporte",
    "Help": "Ayuda",
    "Call the mechanic": "Llamar al mecánico",
    "Hi! I have preset answers about services, estimates, and general information. I cannot send messages to a person. What would you like to know?": "¡Hola! Tengo respuestas predefinidas sobre servicios, presupuestos e información general. No puedo enviar mensajes a una persona. ¿Qué desea saber?",
    "I can’t receive messages for the mechanic. Call (332) 256-1931 to speak with them directly.": "No puedo recibir mensajes para el mecánico. Llame al (332) 256-1931 para hablar directamente.",
    "Call (332) 256-1931 to confirm whether service is available for your address.": "Llame al (332) 256-1931 para confirmar si hay servicio disponible en su dirección.",
    "Call (332) 256-1931 to confirm current availability. No business hours are listed here.": "Llame al (332) 256-1931 para confirmar la disponibilidad actual. Aquí no se indican horarios de atención.",
    "Call (332) 256-1931 with your vehicle and service details to discuss an estimate. Cost depends on the vehicle and work requested.": "Llame al (332) 256-1931 con los datos de su vehículo y servicio para consultar un presupuesto. El costo depende del vehículo y del trabajo solicitado.",
    "Key services include key fob battery replacement, spare or replacement keys, key fob/transponder programming, supported smart-key programming, lost-key replacement, and compatibility checks. Availability depends on vehicle make, model, and year; proof of authorization is required.": "Los servicios de llaves incluyen cambio de batería del control, duplicados o reemplazos, programación de controles y llaves con transponder, programación de llaves inteligentes compatibles, reemplazo de llaves perdidas y verificación de compatibilidad. La disponibilidad depende de la marca, el modelo y el año; se requiere comprobar autorización sobre el vehículo.",
    "Help regaining access to your vehicle when the keys are locked inside. Proof of ownership or authorization is required.": "Ayuda para recuperar el acceso a su vehículo cuando las llaves quedaron dentro. Se requiere comprobante de propiedad o autorización.",
    "Tire-related services are limited to tire pressure checks and TPMS sensor programming.": "Los servicios de llantas se limitan a revisar la presión y programar sensores TPMS.",
    "Online requests are disabled until a service endpoint is configured. Call (332) 256-1931 instead.": "Las solicitudes en línea están desactivadas hasta configurar un servicio de recepción. Llame al (332) 256-1931.",
    "Services include diagnostics, general repairs, oil and fluids, battery service, tire pressure and TPMS, roadside assistance, vehicle lockout assistance, car keys and fobs, A/C and heating, and pre-purchase inspections.": "Ofrecemos diagnóstico, reparaciones generales, aceite y fluidos, servicio de batería, presión de llantas y TPMS, asistencia en carretera, asistencia para apertura de vehículos, llaves y controles, aire acondicionado y calefacción, e inspecciones antes de la compra.",
    "I only have preset answers about listed services and general information. Messages here are not sent to a person. Call (332) 256-1931 for anything that needs a direct response.": "Solo tengo respuestas predefinidas sobre los servicios e información general. Los mensajes no se envían a una persona. Llame al (332) 256-1931 si necesita una respuesta directa."
  };

  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  const languageButtons = document.querySelectorAll(".language-option");
  let language = "en";
  let statusMessage = "";
  let bookingConfigMessage = "";
  let bookingSubmitting = false;
  const originalText = new WeakMap();

  function localize(value) {
    return language === "es" ? translations[value] || value : value;
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) originalText.set(node, node.textContent);
      const source = originalText.get(node);
      const normalized = source.replace(/\s+/g, " ").trim();
      const translated = localize(normalized);
      if (translated !== normalized) {
        const leading = source.match(/^\s*/)[0];
        const trailing = source.match(/\s*$/)[0];
        node.textContent = `${leading}${translated}${trailing}`;
      } else {
        node.textContent = source;
      }
    }
    document.querySelectorAll("[data-i18n-source]").forEach((element) => {
      element.textContent = localize(element.dataset.i18nSource);
    });

    const heroTitle = document.querySelector("[data-i18n-html='heroTitle']");
    heroTitle.innerHTML = language === "es"
      ? 'Mecánico móvil en <span class="accent">Dallas–Fort Worth</span>'
      : 'Mobile mechanic in <span class="accent">Dallas–Fort Worth</span>';

    document.querySelectorAll("[data-i18n-placeholder]").forEach((input) => {
      input.placeholder = localize(input.dataset.i18nPlaceholder);
    });

    document.querySelector(".site-header .logo").setAttribute(
      "aria-label",
      localize("dfwautotech.com home")
    );
    document.querySelector(".nav-toggle").setAttribute(
      "aria-label",
      localize("Toggle navigation")
    );
    menu.setAttribute("aria-label", localize("Main navigation"));
    document.querySelector(".language-switch").setAttribute(
      "aria-label",
      localize("Choose language")
    );
    document.getElementById("support-panel").setAttribute(
      "aria-label",
      localize("Automated support chat")
    );
    document.querySelector(".chat-close").setAttribute(
      "aria-label",
      localize("Close support chat")
    );
    document.querySelector(".chat-prompts").setAttribute(
      "aria-label",
      localize("Suggested questions")
    );
    document.querySelector(".chat-launcher").setAttribute(
      "aria-label",
      localize("Open support chat")
    );

    const description = document.querySelector('meta[name="description"]');
    description.content = language === "es"
      ? "DFW AutoTech ofrece servicio de mecánica móvil en Dallas–Fort Worth. Llame para consultar sobre su vehículo y confirmar disponibilidad en su dirección."
      : "DFW AutoTech provides mobile mechanic services in Dallas–Fort Worth. Call to discuss your vehicle and confirm availability at your address.";
    document.title = language === "es"
      ? "dfwautotech.com | Mecánico móvil en Dallas-Fort Worth, TX"
      : "dfwautotech.com | Mobile Mechanic in Dallas-Fort Worth, TX";

    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    chatMessages.replaceChildren();
    chatGreeted = false;
    if (statusMessage) status.textContent = localize(statusMessage);
    bookingConfigStatus.textContent = localize(bookingConfigMessage);
    submitButton.textContent = localize(getBookingEndpoint().url
      ? bookingSubmitting ? "Sending request..." : "Send service request"
      : "Online request unavailable");
    if (!chatPanel.hidden) {
      addChatMessage("Hi! I have preset answers about services, estimates, and general information. I cannot send messages to a person. What would you like to know?", "assistant", false);
      chatGreeted = true;
    }
  }

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("booking-form");
  const status = document.getElementById("form-status");
  const bookingConfigStatus = document.getElementById("booking-config-status");
  const submitButton = form.querySelector('button[type="submit"]');
  const bookingCallLink = form.querySelector(".booking-call-link");
  form.elements.date.min = new Date().toISOString().split("T")[0];

  const makeSelect = document.getElementById("vehicle-make");
  const makeDetailsField = document.getElementById("vehicle-make-details-field");
  const makeDetailsInput = document.getElementById("vehicle-make-details");
  const modelSelect = document.getElementById("vehicle-model");
  const yearSelect = document.getElementById("vehicle-year");
  const trimSelect = document.getElementById("vehicle-trim");
  const modelDetailsField = document.getElementById("vehicle-model-details-field");
  const modelDetailsInput = document.getElementById("vehicle-model-details");
  const bodyTypeSelect = document.getElementById("vehicle-body-type");
  const fuelTypeSelect = document.getElementById("vehicle-fuel-type");
  const vehicleStatus = document.getElementById("vehicle-status");
  function getBookingEndpoint() {
    const configuredEndpoint = form.dataset.endpoint.trim();
    if (!configuredEndpoint) {
      return {
        url: "",
        message: "Online service requests are unavailable until a booking endpoint is configured. Call (332) 256-1931 instead."
      };
    }

    try {
      const url = new URL(configuredEndpoint, window.location.href);
      const isLocalHttp = url.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
      if ((url.protocol !== "https:" && !isLocalHttp) || url.username || url.password) {
        throw new Error("Booking endpoint must use HTTPS and cannot include credentials.");
      }
      return { url: url.href, message: "" };
    } catch (error) {
      console.error("Invalid booking endpoint configuration.", error);
      return {
        url: "",
        message: "The booking endpoint is invalid. Online requests are disabled. Call (332) 256-1931 instead."
      };
    }
  }

  function refreshBookingConfig() {
    const endpoint = getBookingEndpoint();
    bookingConfigMessage = endpoint.message;
    bookingConfigStatus.textContent = localize(bookingConfigMessage);
    submitButton.disabled = !endpoint.url || bookingSubmitting;
    submitButton.textContent = localize(endpoint.url
      ? bookingSubmitting ? "Sending request..." : "Send service request"
      : "Online request unavailable");
  }

  refreshBookingConfig();

  const makeCache = new Map();
  const modelCache = new Map();
  let makeRequestId = 0;
  let modelRequestId = 0;
  // Curated everyday U.S. makes. Customers can enter other makes manually.
  const commonVehicleMakes = new Set([
    "ACURA", "AUDI", "BMW", "BUICK", "CADILLAC", "CHEVROLET", "CHRYSLER",
    "DODGE", "FORD", "GENESIS", "GMC", "HONDA", "HYUNDAI", "INFINITI",
    "JEEP", "KIA", "LEXUS", "LINCOLN", "MAZDA", "MERCEDES-BENZ", "MINI",
    "MITSUBISHI", "NISSAN", "RAM", "SUBARU", "TESLA", "TOYOTA",
    "VOLKSWAGEN", "VOLVO"
  ]);
  const excludedCommercialModels = [
    /^f[- ]?(?:250|350|450|550|650|750|5[0-9]0|6[0-9]0|7[0-9]0)(?:\s*(?:super\s*duty|sd))?\b/i,
    /^(?:silverado|sierra)\s+(?:2500|3500)(?:\s*hd)?\b/i,
    /^(?:ram\s+)?(?:2500|3500|4500|5500|4[5-9]00|5[0-9]00|6[0-9]00)(?:\s*hd)?\b/i,
    /^titan\s+xd\b/i,
    /\b(?:medium|heavy)[ -]?duty\b/i,
    /\b(?:box truck|dump truck|cab[- ]?chassis|chassis cab|tractor|semi(?:-| )?truck)\b/i,
    /^(?:npr|nqr|nrr|ftr|fvr|frr|vnl|vnr|vnx|vhd)\b/i,
    /^(?:express|transit|econoline|e-series|pro ?master|promaster|savana|sprinter|edv)\b/i
  ];
  const lightPickupModelsByMake = {
    FORD: [/^f[- ]?150(?:\s+lightning)?$/i, /^ranger$/i, /^maverick$/i],
    CHEVROLET: [/^silverado(?:\s+(?:1500(?:\s+ld)?|ev))?$/i, /^colorado$/i, /^s[- ]?10$/i],
    GMC: [/^sierra(?:\s+(?:1500(?:\s+limited)?|ev))?$/i, /^canyon$/i, /^sonoma$/i],
    RAM: [/^1500(?:\s+classic)?$/i],
    TOYOTA: [/^(?:tacoma|tundra|pickup)$/i],
    NISSAN: [/^(?:frontier|titan|hardbody|d21)$/i],
    HONDA: [/^ridgeline$/i],
    JEEP: [/^gladiator$/i],
    HYUNDAI: [/^santa cruz$/i],
    RIVIAN: [/^r1t$/i],
    MAZDA: [/^b[- ]?(?:series|[23][0-9]00)$/i],
    DODGE: [/^dakota$/i],
    MITSUBISHI: [/^raider$/i],
    SUZUKI: [/^equator$/i],
    ISUZU: [/^(?:hombre|i[- ]series)$/i]
  };

  function isLightPickupModel(makeName, model) {
    const makeKey = makeName.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();
    return (lightPickupModelsByMake[makeKey] || []).some((pattern) => pattern.test(model.trim()));
  }

  function setSelectOptions(select, placeholder, options) {
    select.replaceChildren();
    const prompt = document.createElement("option");
    prompt.value = "";
    prompt.dataset.i18nSource = placeholder;
    prompt.textContent = localize(placeholder);
    select.append(prompt);

    options.forEach((value) => {
      const option = document.createElement("option");
      const optionValue = typeof value === "string" ? value : value.value;
      const label = typeof value === "string" ? value : value.label;
      option.value = optionValue;
      option.dataset.i18nSource = label;
      option.textContent = localize(label);
      select.append(option);
    });
  }

  setSelectOptions(trimSelect, "Select year, make, and model first", []);
  trimSelect.disabled = true;
  setSelectOptions(bodyTypeSelect, "Select body type", [
    "Sedan",
    "Coupe",
    "Convertible",
    "Hatchback",
    "Wagon",
    "SUV",
    "Crossover",
    "Minivan",
    "Pickup",
    "Other / Not Listed",
    "Not sure"
  ]);
  setSelectOptions(fuelTypeSelect, "Select fuel type", [
    "Gasoline",
    "Diesel",
    "Hybrid",
    "Plug-in hybrid",
    "Electric",
    "Flex-fuel (E85)",
    "Other / Not Listed",
    "Not sure"
  ]);

  const trimOptionsByMake = {
    BMW: [
      { model: /(?:^|\b)(?:2|3|4|5|6|7)[ -]*Series\b|^(?:2|3|4|5|6|7)\d{2}[di]?\b|^M(?:2|3|4|5|6)(?:\d{2})?[di]?\b/i, options: ["Base", "Luxury Line", "Sport Line", "M Sport Package", "xDrive", "sDrive", "Convertible", "Gran Coupe"] },
      { model: /^X[1-7]\b/i, options: ["sDrive", "xDrive", "xLine", "M Sport Package", "M Performance"] }
    ],
    TOYOTA: [
      { model: /^(?:Camry|Corolla)\b/i, options: ["LE", "SE", "XLE", "XSE", "Limited", "TRD", "Hybrid LE", "Hybrid SE", "Hybrid XLE"] },
      { model: /^RAV4\b/i, options: ["LE", "XLE", "XLE Premium", "Adventure", "TRD Off-Road", "Limited", "Hybrid", "Prime"] },
      { model: /^(?:Tacoma|Tundra)\b/i, options: ["SR", "SR5", "TRD Sport", "TRD Off-Road", "Limited", "Platinum", "TRD Pro", "TRD Pro i-FORCE MAX"] },
      { model: /^(?:Highlander|4Runner|Prius)\b/i, options: ["LE", "XLE", "Limited", "Platinum", "TRD Off-Road", "TRD Pro", "Hybrid", "Prime"] }
    ],
    HONDA: [
      { model: /^Accord\b/i, options: ["LX", "Sport", "EX", "EX-L", "Touring", "Hybrid Sport", "Hybrid EX-L", "Hybrid Touring"] },
      { model: /^Civic\b/i, options: ["LX", "Sport", "EX", "EX-L", "Touring", "Si", "Type R", "Hybrid Sport"] },
      { model: /^(?:CR-V|Pilot|Passport|Odyssey|Ridgeline)\b/i, options: ["LX", "Sport", "EX", "EX-L", "Touring", "TrailSport", "Black Edition"] }
    ],
    FORD: [
      { model: /^F-?150\b/i, options: ["XL", "XLT", "Lariat", "King Ranch", "Platinum", "Limited", "Tremor", "Raptor"] },
      { model: /^Mustang Mach-E\b/i, options: ["Select", "Premium", "California Route 1", "GT", "GT Performance"] },
      { model: /^Mustang\b/i, options: ["EcoBoost", "EcoBoost Premium", "GT", "GT Premium", "Dark Horse", "Shelby GT500"] },
      { model: /^(?:Escape|Explorer|Bronco Sport|Bronco|Edge)\b/i, options: ["Base", "Active", "ST-Line", "Big Bend", "Outer Banks", "Badlands", "Limited", "ST", "Platinum"] }
    ],
    CHEVROLET: [
      { model: /^Silverado\b/i, options: ["WT", "Custom", "LT", "RST", "LTZ", "High Country", "Custom Trail Boss", "LT Trail Boss"] },
      { model: /^(?:Equinox|Traverse|Tahoe|Suburban|Blazer)\b/i, options: ["LS", "LT", "RS", "Premier", "Z71", "High Country", "Activ"] },
      { model: /^Malibu\b/i, options: ["LS", "RS", "LT", "Premier"] }
    ],
    RAM: [
      { model: /^1500\b/i, options: ["Tradesman", "Big Horn", "Laramie", "Rebel", "Limited", "Limited Longhorn", "TRX"] }
    ],
    JEEP: [
      { model: /^(?:Wrangler|Gladiator)\b/i, options: ["Sport", "Willys", "Sahara", "Rubicon", "High Altitude", "Mojave"] },
      { model: /^(?:Grand Cherokee|Cherokee|Compass|Renegade)\b/i, options: ["Laredo", "Altitude", "Limited", "Overland", "Summit", "Trailhawk"] }
    ],
    NISSAN: [
      { model: /^(?:Altima|Sentra|Rogue|Pathfinder|Murano|Kicks)\b/i, options: ["S", "SV", "SR", "SL", "Platinum", "Rock Creek"] },
      { model: /^(?:Frontier|Titan)\b/i, options: ["S", "SV", "PRO-X", "PRO-4X", "SL", "Platinum Reserve"] }
    ],
    HYUNDAI: [
      { model: /^(?:Elantra|Sonata|Tucson|Santa Fe|Palisade|Kona)\b/i, options: ["SE", "SEL", "Limited", "N Line", "SEL Convenience", "Calligraphy"] }
    ],
    KIA: [
      { model: /^(?:Forte|K4|K5|Sportage|Sorento|Telluride|Seltos)\b/i, options: ["LX", "S", "EX", "SX", "SX Prestige", "X-Line", "X-Pro"] }
    ],
    SUBARU: [
      { model: /^(?:Impreza|Legacy|Crosstrek|Forester|Outback|Ascent)\b/i, options: ["Base", "Premium", "Sport", "Limited", "Touring", "Wilderness", "Onyx Edition"] }
    ],
    MAZDA: [
      { model: /^(?:Mazda3|CX-30|CX-5|CX-50|CX-90|MX-5)\b/i, options: ["2.5 S", "Select", "Preferred", "Carbon Edition", "Premium", "Turbo", "Turbo Premium", "Grand Touring"] }
    ],
    LEXUS: [
      { model: /^(?:ES|IS|LS|UX|NX|RX|GX|TX)\b/i, options: ["Base", "Premium", "Luxury", "F SPORT", "F SPORT Handling", "Black Line Special Edition"] }
    ],
    AUDI: [
      { model: /^(?:A3|A4|A5|A6|A7|A8|Q3|Q5|Q7|Q8|e-tron)\b/i, options: ["Premium", "Premium Plus", "Prestige", "S line", "S", "RS"] }
    ],
    TESLA: [
      { model: /^(?:Model 3|Model Y|Model S|Model X)\b/i, options: ["Rear-Wheel Drive", "Long Range", "All-Wheel Drive", "Performance", "Plaid"] }
    ],
    "MERCEDES-BENZ": [
      { model: /^(?:A|C|E|S|CLA|CLS|GLA|GLB|GLC|GLE|GLS)-?Class\b/i, options: ["Base", "4MATIC", "AMG Line", "AMG", "Maybach"] }
    ],
    VOLKSWAGEN: [
      { model: /^(?:Jetta|Passat|Golf|Tiguan|Atlas|Taos|ID\.4)\b/i, options: ["S", "SE", "SEL", "SEL Premium", "R-Line", "Sport", "GTI", "R"] }
    ]
  };

  function updateTrimOptions() {
    const makeOption = makeSelect.selectedOptions[0];
    const makeName = makeOption ? makeOption.dataset.i18nSource.toUpperCase() : "";
    const modelName = modelSelect.value;
    const makeRules = trimOptionsByMake[makeName];
    const matchingRule = makeRules && makeRules.find((rule) => rule.model.test(modelName));
    const options = matchingRule ? matchingRule.options.slice() : [];

    if (!options.includes("Other / Not Listed")) options.push("Other / Not Listed");
    if (!options.includes("Not sure")) options.push("Not sure");
    setSelectOptions(trimSelect, options.length > 2
      ? "Select trim / variant"
      : "No listed trims for this vehicle; add details below", options);
    trimSelect.disabled = !modelName;
  }

  function inferFuelType(make, model) {
    const makeName = make.toUpperCase();
    const modelName = model.trim();

    if (makeName === "BMW") {
      if (/^(?:i[13457]\b|iX(?:\d+\b)?)/i.test(modelName)) return "Electric";
      if (/^i8\b/i.test(modelName)) return "Plug-in hybrid";
      if (/\b(?:\d{2,3}e|activehybrid)\b/i.test(modelName)) return "Plug-in hybrid";
      if (/^\d{2,3}d\b/i.test(modelName) || /\b\d{2,3}d(?:\s|$)/i.test(modelName)) return "Diesel";
      if (/^\d{2,3}i\b/i.test(modelName) || /\b\d{2,3}i(?:\s|$)/i.test(modelName)) return "Gasoline";
      return "";
    }

    if (makeName === "AUDI") {
      if (/\be-tron\b/i.test(modelName)) return "Electric";
      if (/\bTFSI\s?e\b/i.test(modelName)) return "Plug-in hybrid";
      if (/\bTDI\b/i.test(modelName)) return "Diesel";
      if (/\bTFSI\b/i.test(modelName)) return "Gasoline";
    }

    if (makeName === "MERCEDES-BENZ") {
      if (/^(?:EQ[AEBS]|EQS|EQE)\b/i.test(modelName)) return "Electric";
      if (/\b(?:CDI|BLUETEC|DIESEL)\b/i.test(modelName)) return "Diesel";
      if (/\b(?:350|450|580)e\b/i.test(modelName)) return "Plug-in hybrid";
    }

    if (makeName === "VOLKSWAGEN") {
      if (/^(?:ID\.|e-Golf|e-up)/i.test(modelName)) return "Electric";
      if (/\bGTE\b/i.test(modelName)) return "Plug-in hybrid";
      if (/\bTDI\b/i.test(modelName)) return "Diesel";
      if (/\bTSI\b/i.test(modelName)) return "Gasoline";
    }

    if (makeName === "FORD") {
      if (/\b(?:Lightning|Mach-E)\b/i.test(modelName)) return "Electric";
      if (/\bPower Stroke\b/i.test(modelName)) return "Diesel";
      if (/\b(?:Hybrid|PowerBoost)\b/i.test(modelName)) return "Hybrid";
      if (/\bEcoBoost\b/i.test(modelName)) return "Gasoline";
    }

    if (makeName === "RAM" && /\bEcoDiesel\b/i.test(modelName)) return "Diesel";
    if (makeName === "JEEP" && /\bEcoDiesel\b/i.test(modelName)) return "Diesel";

    if (makeName === "CHEVROLET") {
      if (/^(?:Bolt|Spark EV)\b/i.test(modelName)) return "Electric";
      if (/^(?:Volt|Malibu Hybrid)\b/i.test(modelName)) return "Plug-in hybrid";
      if (/\bDuramax\b/i.test(modelName)) return "Diesel";
      if (/\bHybrid\b/i.test(modelName)) return "Hybrid";
    }

    if (makeName === "TOYOTA") {
      if (/\bPrime\b/i.test(modelName)) return "Plug-in hybrid";
      if (/\bHybrid\b|\bi-FORCE MAX\b/i.test(modelName)) return "Hybrid";
      if (/\bD-4D\b/i.test(modelName)) return "Diesel";
    }

    if (["HONDA", "HYUNDAI", "KIA"].includes(makeName)) {
      if (/\b(?:PHEV|Plug-in Hybrid)\b/i.test(modelName)) return "Plug-in hybrid";
      if (/\bHybrid\b/i.test(modelName)) return "Hybrid";
      if (/\bEV\b/i.test(modelName)) return "Electric";
    }

    if (["TESLA", "RIVIAN", "LUCID", "POLESTAR"].includes(makeName)) return "Electric";
    return "";
  }

  function updateFuelTypeFromModel() {
    const makeOption = makeSelect.selectedOptions[0];
    const makeName = makeSelect.value === "other"
      ? makeDetailsInput.value
      : makeOption ? makeOption.dataset.i18nSource : "";
    const modelName = modelSelect.value === "Other / Not Listed"
      ? modelDetailsInput.value
      : modelSelect.value;
    const inferredFuel = inferFuelType(makeName, modelName);
    fuelTypeSelect.value = inferredFuel;
  }

  function updateModelDetailsVisibility() {
    const isUnlistedMake = makeSelect.value === "other";
    const isUnlistedModel = modelSelect.value === "Other / Not Listed";
    makeDetailsField.hidden = !isUnlistedMake;
    makeDetailsInput.required = isUnlistedMake;
    modelDetailsField.hidden = !(isUnlistedMake || isUnlistedModel);
    modelDetailsInput.required = !modelDetailsField.hidden;
    if (!isUnlistedMake) makeDetailsInput.value = "";
    if (modelDetailsField.hidden) modelDetailsInput.value = "";
  }

  function normalizeModelName(makeName, model) {
    const normalized = model.replace(/\s+/g, " ").trim();
    if (makeName.toUpperCase() !== "BMW") return normalized;
    return normalized.replace(/\b(\d{2,3})([DI])\b/g, (_, series, engine) => `${series}${engine.toLowerCase()}`);
  }

  function setVehicleStatus(message, isError) {
    vehicleStatus.dataset.i18nSource = message || "";
    vehicleStatus.textContent = localize(message || "");
    vehicleStatus.classList.toggle("error", Boolean(isError));
  }

  async function fetchNhtsaResults(path) {
    const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/${path}`);
    if (!response.ok) {
      throw new Error(`NHTSA vPIC request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data.Results)) {
      throw new Error("NHTSA vPIC returned an invalid vehicle list");
    }
    return data.Results;
  }

  function displayMakeName(name) {
    if (name === "MERCEDES-BENZ") return "Mercedes-Benz";
    const acronyms = new Set(["BMW", "GMC", "FIAT", "MINI", "RAM", "KIA", "BYD"]);
    return name.split(/\s+/).map((part) => {
      const upper = part.toUpperCase();
      return acronyms.has(upper)
        ? upper
        : `${part.charAt(0).toUpperCase()}${part.slice(1).toLowerCase()}`;
    }).join(" ");
  }

  function isCommercialModel(model) {
    return excludedCommercialModels.some((pattern) => pattern.test(model));
  }

  async function loadMakes(year) {
    const requestId = ++makeRequestId;
    makeSelect.disabled = true;
    modelSelect.disabled = true;
    setSelectOptions(makeSelect, "Select make", []);
    setSelectOptions(modelSelect, "Select year and make first", []);
    setVehicleStatus("Loading vehicle makes...", false);

    try {
      const cacheKey = String(year);
      let makes = makeCache.get(cacheKey);
      if (!makes) {
        const vehicleTypes = ["passenger car", "multipurpose passenger vehicle"];
        const [results, truckResults] = await Promise.all([
          Promise.all(vehicleTypes.map((type) =>
            fetchNhtsaResults(`GetMakesForVehicleType/${encodeURIComponent(type)}?year=${year}&format=json`)
          )),
          fetchNhtsaResults(`GetMakesForVehicleType/truck?year=${year}&format=json`)
        ]);
        const uniqueMakes = new Map();
        function addMake(item, trucksOnly = false) {
          if (!item.MakeId || typeof item.MakeName !== "string") return;
          const makeName = item.MakeName.trim().toUpperCase();
          if (!commonVehicleMakes.has(makeName) ||
              (trucksOnly && !Object.hasOwn(lightPickupModelsByMake, makeName))) return;
          if (!uniqueMakes.has(makeName)) {
            uniqueMakes.set(makeName, { id: item.MakeId, name: makeName });
          }
        }
        results.flat().forEach((item) => addMake(item));
        truckResults.forEach((item) => addMake(item, true));
        makes = [...uniqueMakes.values()]
          .sort((a, b) => a.name.localeCompare(b.name));
        makeCache.set(cacheKey, makes);
      }

      if (requestId !== makeRequestId) return;
      const options = makes.map((make) => ({
        value: String(make.id),
        label: displayMakeName(make.name)
      }));
      options.push({ value: "other", label: "Other / Not Listed" });
      setSelectOptions(makeSelect, "Select make", options);
      makeSelect.disabled = false;
      setVehicleStatus("", false);
    } catch (error) {
      if (requestId !== makeRequestId) return;
      console.error("Unable to load vehicle makes from NHTSA vPIC.", error);
      setSelectOptions(makeSelect, "Select make", [
        { value: "other", label: "Other / Not Listed" }
      ]);
      makeSelect.disabled = false;
      setVehicleStatus("Could not load vehicle data from NHTSA. Refresh the page to retry, or choose Other / Not Listed.", true);
    }
  }

  async function loadModels(makeId, year) {
    const requestId = ++modelRequestId;
    modelSelect.disabled = true;
    setSelectOptions(modelSelect, "Select model", []);
    setVehicleStatus("Loading models...", false);

    try {
      const cacheKey = `${year}:${makeId}`;
      let models = modelCache.get(cacheKey);
      if (!models) {
        const vehicleTypes = ["Passenger Car", "Multipurpose Passenger Vehicle", "Truck"];
        const results = await Promise.all(vehicleTypes.map((type) =>
          fetchNhtsaResults(`GetModelsForMakeIdYear/makeId/${makeId}/vehicleType/${encodeURIComponent(type)}/modelyear/${year}?format=json`)
        ));
        const selectedMake = makeSelect.selectedOptions[0];
        const makeName = selectedMake ? selectedMake.dataset.i18nSource : "";
        const standardModels = results.slice(0, 2).flat()
          .map((item) => item.Model_Name && normalizeModelName(makeName, item.Model_Name))
          .filter((model) => model && !isCommercialModel(model));
        const pickupModels = results[2]
          .map((item) => item.Model_Name && normalizeModelName(makeName, item.Model_Name))
          .filter((model) => model && isLightPickupModel(makeName, model) && !isCommercialModel(model));
        const listedModels = [...standardModels, ...pickupModels];
        const uniqueModels = new Map();
        listedModels.forEach((model) => {
          const key = model.toLocaleLowerCase();
          if (!uniqueModels.has(key)) uniqueModels.set(key, model);
        });
        models = [...uniqueModels.values()].sort((a, b) => a.localeCompare(b));
        modelCache.set(cacheKey, models);
      }

      if (requestId !== modelRequestId) return;
      const options = models.map((model) => ({ value: model, label: model }));
      options.push({ value: "Other / Not Listed", label: "Other / Not Listed" });
      setSelectOptions(modelSelect, "Select model", options);
      modelSelect.disabled = false;
      setVehicleStatus("", false);
    } catch (error) {
      if (requestId !== modelRequestId) return;
      console.error("Unable to load vehicle models from NHTSA vPIC.", error);
      setSelectOptions(modelSelect, "Select model", [
        { value: "Other / Not Listed", label: "Other / Not Listed" }
      ]);
      modelSelect.disabled = false;
      updateTrimOptions();
      setVehicleStatus("Could not load vehicle models from NHTSA. Choose Other / Not Listed and enter the model manually.", true);
    }
  }

  setSelectOptions(modelSelect, "Select year and make first", []);
  modelSelect.disabled = true;
  setSelectOptions(makeSelect, "Select year first", []);
  makeSelect.disabled = true;
  const currentYear = new Date().getFullYear();
  setSelectOptions(
    yearSelect,
    "Select year",
    Array.from({ length: currentYear - 1980 }, (_, index) => String(currentYear - index))
  );

  yearSelect.addEventListener("change", () => {
    ++modelRequestId;
    fuelTypeSelect.value = "";
    makeDetailsField.hidden = true;
    makeDetailsInput.required = false;
    makeDetailsInput.value = "";
    modelDetailsField.hidden = true;
    modelDetailsInput.required = false;
    modelDetailsInput.value = "";
    setSelectOptions(trimSelect, "Select year, make, and model first", []);
    trimSelect.disabled = true;
    const year = yearSelect.value;
    if (!year) {
      ++makeRequestId;
      setSelectOptions(makeSelect, "Select year first", []);
      makeSelect.disabled = true;
      setSelectOptions(modelSelect, "Select year and make first", []);
      modelSelect.disabled = true;
      setVehicleStatus("", false);
      return;
    }
    loadMakes(year);
  });

  makeSelect.addEventListener("change", () => {
    const make = makeSelect.value;
    const year = yearSelect.value;
    ++modelRequestId;
    fuelTypeSelect.value = "";
    makeDetailsField.hidden = true;
    makeDetailsInput.required = false;
    makeDetailsInput.value = "";
    modelDetailsField.hidden = true;
    modelDetailsInput.required = false;
    modelDetailsInput.value = "";
    setSelectOptions(trimSelect, "Select year, make, and model first", []);
    trimSelect.disabled = true;

    if (!make || !year) {
      setSelectOptions(modelSelect, "Select year and make first", []);
      modelSelect.disabled = true;
      return;
    }

    if (make === "other") {
      setSelectOptions(modelSelect, "Select model", [
        { value: "Other / Not Listed", label: "Other / Not Listed" }
      ]);
      modelSelect.disabled = false;
      updateModelDetailsVisibility();
      updateTrimOptions();
      setVehicleStatus("", false);
      return;
    }

    loadModels(make, year);
  });

  modelSelect.addEventListener("change", () => {
    updateModelDetailsVisibility();
    updateTrimOptions();
    updateFuelTypeFromModel();
  });
  makeDetailsInput.addEventListener("input", updateFuelTypeFromModel);
  modelDetailsInput.addEventListener("input", updateFuelTypeFromModel);

  form.addEventListener("input", (event) => {
    if (event.target.matches("input, select, textarea")) {
      event.target.classList.remove("invalid");
      if (statusMessage) {
        statusMessage = "";
        status.textContent = "";
        status.classList.remove("error");
      }
    }
  });
  form.addEventListener("change", (event) => {
    if (event.target.matches("input, select, textarea")) {
      event.target.classList.remove("invalid");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (bookingSubmitting) return;

    const endpoint = getBookingEndpoint();
    if (!endpoint.url) {
      refreshBookingConfig();
      statusMessage = endpoint.message;
      status.textContent = localize(statusMessage);
      status.classList.add("error");
      return;
    }

    updateModelDetailsVisibility();
    const requiredFields = [...form.querySelectorAll("[required]")];
    let firstInvalidField = null;
    requiredFields.forEach((field) => {
      const valid = field.value.trim() !== "" && field.checkValidity();
      field.classList.toggle("invalid", !valid);
      if (!valid && !firstInvalidField) firstInvalidField = field;
    });

    if (firstInvalidField) {
      statusMessage = firstInvalidField.name === "phone" && firstInvalidField.value.trim()
        ? "Please enter a valid phone number."
        : "Please fill in all required fields.";
      status.textContent = localize(statusMessage);
      status.classList.add("error");
      if (!firstInvalidField.disabled) {
        firstInvalidField.focus();
        firstInvalidField.reportValidity();
      }
      return;
    }

    status.classList.remove("error");
    bookingSubmitting = true;
    refreshBookingConfig();
    statusMessage = "Sending request...";
    status.textContent = localize(statusMessage);

    const fields = Object.fromEntries(new FormData(form).entries());
    const selectedMake = makeSelect.selectedOptions[0];
    const selectedModel = modelSelect.selectedOptions[0];
    fields.make = makeSelect.value === "other"
      ? makeDetailsInput.value.trim()
      : selectedMake.dataset.i18nSource;
    fields.model = modelSelect.value === "Other / Not Listed"
      ? modelDetailsInput.value.trim()
      : selectedModel.dataset.i18nSource;
    delete fields.makeDetails;
    delete fields.modelDetails;

    try {
      const response = await fetch(endpoint.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields)
      });
      let confirmation = null;
      try {
        confirmation = await response.json();
      } catch (error) {
        console.error("Booking service returned a non-JSON response.", error);
      }

      if (response.ok && confirmation && confirmation.received === true) {
        statusMessage = "Request received by the service provider. This is not an appointment confirmation. Call (332) 256-1931 to confirm availability and timing.";
        status.classList.remove("error");
      } else {
        statusMessage = "The service could not confirm receipt. No appointment has been made. Please call (332) 256-1931.";
        status.classList.add("error");
      }
      status.textContent = localize(statusMessage);
    } catch (error) {
      console.error("Unable to send service request.", error);
      statusMessage = "Unable to send your request right now. Please call (332) 256-1931.";
      status.textContent = localize(statusMessage);
      status.classList.add("error");
    } finally {
      bookingSubmitting = false;
      refreshBookingConfig();
    }
  });

  const chatPanel = document.getElementById("support-panel");
  const chatLauncher = document.querySelector(".chat-launcher");
  const chatClose = document.querySelector(".chat-close");
  const chatMessages = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  let chatGreeted = false;

  function addChatMessage(text, sender, includePhoneLink) {
    const message = document.createElement("div");
    message.className = `chat-message ${sender}`;
    message.textContent = localize(text);

    if (includePhoneLink) {
      const link = document.createElement("a");
      link.href = "tel:+13322561931";
      link.textContent = localize("Call (332) 256-1931");
      message.append(document.createElement("br"), link);
    }

    chatMessages.append(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getChatReply(message) {
    const question = message.toLowerCase();
    const matches = (...terms) => terms.some((term) => question.includes(term));

    if (matches("human", "person", "mechanic", "someone", "talk to", "representative", "persona", "mecánico", "mecanico", "hablar con")) {
      return {
        text: "I can’t receive messages for the mechanic. Call (332) 256-1931 to speak with them directly.",
        contact: true
      };
    }
    if (matches("area", "areas", "where", "location", "dfw", "dallas", "fort worth", "service zone", "zona", "dónde", "donde", "ubicación", "ubicacion", "cobertura")) {
      return {
        text: "Call (332) 256-1931 to confirm whether service is available for your address.",
        contact: true
      };
    }
    if (matches("hour", "hours", "open", "when", "time", "schedule", "horario", "hora", "abierto", "abren")) {
      return {
        text: "Call (332) 256-1931 to confirm current availability. No business hours are listed here.",
        contact: true
      };
    }
    if (matches("price", "pricing", "cost", "how much", "fee", "precio", "precios", "costo", "cuánto", "cuanto")) {
      return {
        text: "Call (332) 256-1931 with your vehicle and service details to discuss an estimate. Cost depends on the vehicle and work requested.",
        contact: true
      };
    }
    if (matches("lockout", "locked", "unlock", "door", "cerrado", "abrir", "puerta", "apertura", "llave dentro", "llaves dentro", "quedaron dentro")) {
      return {
        text: "Help regaining access to your vehicle when the keys are locked inside. Proof of ownership or authorization is required.",
        contact: true
      };
    }
    if (matches("key", "keys", "fob", "transponder", "smart key", "llave", "llaves", "control", "controles", "transponder")) {
      return {
        text: "Key services include key fob battery replacement, spare or replacement keys, key fob/transponder programming, supported smart-key programming, lost-key replacement, and compatibility checks. Availability depends on vehicle make, model, and year; proof of authorization is required.",
        contact: true
      };
    }
    if (matches("tire", "tyre", "tpms", "pressure", "llanta", "llantas", "presión", "presion")) {
      return {
        text: "Tire-related services are limited to tire pressure checks and TPMS sensor programming.",
        contact: true
      };
    }
    if (matches("book", "booking", "appointment", "schedule", "cita", "reservar", "reservación", "reserva")) {
      return {
        text: "Online requests are disabled until a service endpoint is configured. Call (332) 256-1931 instead.",
        contact: true
      };
    }
    if (matches("service", "services", "repair", "help", "servicio", "servicios", "reparación", "reparacion", "ayuda")) {
      return {
        text: "Services include diagnostics, general repairs, oil and fluids, battery service, tire pressure and TPMS, roadside assistance, basic lockouts, car keys and fobs, A/C and heating, and pre-purchase inspections.",
        contact: true
      };
    }

    return {
      text: "I only have preset answers about listed services and general information. Messages here are not sent to a person. Call (332) 256-1931 for anything that needs a direct response.",
      contact: true
    };
  }

  function sendChatMessage(text) {
    const question = text.trim();
    if (!question) return;

    addChatMessage(question, "user", false);
    const reply = getChatReply(question);
    addChatMessage(reply.text, "assistant", reply.contact);
  }

  function setChatOpen(open) {
    chatPanel.hidden = !open;
    chatLauncher.setAttribute("aria-expanded", String(open));
    if (open) {
      if (!chatGreeted) {
        addChatMessage("Hi! I have preset answers about services, estimates, and general information. I cannot send messages to a person. What would you like to know?", "assistant", false);
        chatGreeted = true;
      }
      chatInput.focus();
    } else {
      chatLauncher.focus();
    }
  }

  chatLauncher.addEventListener("click", () => setChatOpen(chatPanel.hidden));
  chatClose.addEventListener("click", () => setChatOpen(false));
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendChatMessage(chatInput.value);
    chatInput.value = "";
    chatInput.focus();
  });
  document.querySelectorAll(".chat-prompts button").forEach((button) => {
    button.addEventListener("click", () => sendChatMessage(button.textContent));
  });
  chatMessages.addEventListener("click", (event) => {
    if (event.target.closest('a[href^="tel:"]')) setChatOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !chatPanel.hidden) setChatOpen(false);
  });

  applyLanguage("en");
})();
