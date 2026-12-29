---
home: false
article: false
sidebar: false
lang: es-ES
title: Roadmap
description: La hoja de ruta de ocelot.social muestra las funcionalidades más importantes planificadas y el estado actual del desarrollo.
---

Aquí puedes ver las funcionalidades más importantes planificadas y el progreso actual del desarrollo de *ocelot.social*.

<!-- markdownlint-disable MD033 -->
<RoadmapProgress
  label-done="Completado"
  label-in-progress="En curso"
  label-planned="Planificado"
  label-previously-completed="Ya completado …"
  label-more-planned="… y más planificado"
  label-in-crowdfunding="en el crowdfunding"
  label-crowdfunding="crowdfunding"
  label-to-crowdfunding="A la campaña"
  label-funded-by-crowdfunding="financiado por crowdfunding"
  label-to-release="Notas de la versión"
  :visible-done="4"
  :visible-planned="4"
  :done-step="4"
  :planned-step="4"
  :items="[
    { id: 0, title: 'Notificaciones mejoradas', description: 'Más tipos de notificaciones y funciones mejoradas para una mejor experiencia de usuario.', status: 'done', issues: [] },
    { id: 1, title: 'Publicaciones fijadas en grupos', description: 'Las publicaciones importantes se pueden fijar en la parte superior de los grupos para que permanezcan visibles.', status: 'done', issues: [6233], crowdfunding: 'pinned-posts-in-groups', release: '2026-02-15-release-3-14-1-pi' },
    { id: 2, title: 'Chat de grupo', description: 'Salas de chat para grupos para que los miembros puedan comunicarse en tiempo real.', status: 'done', issues: [], crowdfunding: 'chat-for-groups', release: '2026-05-06-release-3-16-chatty-cat' },
    { id: 10, title: 'Roles y permisos', description: 'Un sistema de roles y permisos para toda la red, para que las comunidades controlen con precisión quién puede usar cada función.', status: 'done', issues: [], release: '2026-06-26-release-3-17-live-cat' },
    { id: 11, title: 'Sistema de marca', description: 'Marcas propias como paquetes, con las que los administradores ajustan el logo, los colores, los textos y más de su red.', status: 'done', issues: [], release: '2026-08-03-release-3-18-0' },
    { id: 12, title: 'Roles y permisos de grupo', description: 'Cada grupo obtiene sus propios roles con permisos detallados a partir de plantillas de la red: quién puede encontrar, leer, unirse o publicar en un grupo.', status: 'done', issues: [], release: '2026-10-13-release-3-21' },
    { id: 16, title: 'Moderación de grupos', description: 'Los administradores de grupo pueden gestionar y moderar a los miembros, con sus propios permisos en lugar de reglas de toda la red.', status: 'done', issues: [7702], release: '2026-10-13-release-3-21' },
    { id: 13, title: 'Lista de participantes en videollamadas', description: 'Una lista de las personas en la llamada, con moderación: mostrar a alguien en grande, abrir su perfil, silenciarlo o ceder la moderación.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 14, title: 'Chat de la llamada', description: 'Cada videollamada tiene su propia sala de chat, independiente del chat de grupo.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 15, title: 'Borradores de chat', description: 'Cada chat conserva el mensaje que empezaste pero aún no has enviado.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 17, title: 'Opciones de las miniaturas de video', description: 'Cada miniatura de la llamada se puede agrandar, achicar u ocultar solo para ti; tu cámara o la de otra persona se puede reflejar.', status: 'done', issues: [11637] },
    { id: 9, title: 'Profesionalizar las videollamadas', description: 'Más herramientas de moderación y funciones de comodidad para las videollamadas, como pedir la palabra, reacciones, una sala de espera y bloquear una llamada.', status: 'in-progress', issues: [10840] },
    { id: 7, title: 'Visibilidad de publicaciones y borradores', description: 'Guardar publicaciones como borradores y controlar la visibilidad de publicaciones individuales.', status: 'in-progress', issues: [2198, 4965], crowdfunding: 'public-content' },
    { id: 3, title: 'Ampliar eventos', description: 'Funciones avanzadas de eventos como listas de asistentes, integración de calendario y recordatorios.', status: 'planned', issues: [] },
    { id: 4, title: 'SSO / LDAP / SAML', description: 'Integración de inicio de sesión único para organizaciones con gestión de usuarios existente.', status: 'planned', issues: [3200] },
    { id: 5, title: 'Notificaciones push', description: 'Notificaciones instantáneas en el dispositivo para nuevas publicaciones, comentarios o mensajes.', status: 'planned', issues: [4327] },
    { id: 6, title: 'Eliminación de grupos', description: 'Los grupos se pueden eliminar por completo, incluyendo todo su contenido.', status: 'in-progress', issues: [5388] },
    { id: 8, title: 'Migración de Vue 2 → Vue 3', description: 'Migración del frontend a Vue 3 para un mejor rendimiento y preparación para el futuro.', status: 'in-progress', issues: [6384, 6682, 6683, 6685, 6951, 6684, 6686] },
    { id: 18, title: 'Apprise para notificaciones avanzadas', description: 'Las publicaciones y notificaciones se pueden reenviar mediante Apprise a plataformas externas como Telegram o WhatsApp.', status: 'planned', issues: [6541] },
    { id: 19, title: 'Federación entre redes Ocelot', description: 'Las redes Ocelot se pueden conectar entre sí y con otras plataformas mediante ActivityPub.', status: 'planned', issues: [6852] },
    { id: 20, title: 'Tipos de publicación para oferta y demanda', description: 'Nuevos tipos de publicación para publicar ofertas y solicitudes en un grupo o en toda la red.', status: 'planned', issues: [11740] },
  ]"
/>
<!-- markdownlint-enable MD033 -->

¿Quieres apoyar una funcionalidad o contribuir? [¡Participa!](/es/contribute/)
