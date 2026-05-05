Este proyecto lo voy a trabajar con Spec Driven Development por lo tanto necesito una carpeta `docs` para almacenar la documentación.
De acuerdo a las tecnologías usadas según el @README.md construye la estructura de la carpeta `docs` para que pueda documentar la especificación del proyecto, desde las solicitudes de implementación o de cambio hasta la documentación de usuario, pasando por las características e historias de usuario.

---

Como experto en documentación de proyectos de desarrollo de software, ayúdame a completar solo la carpeta `spec/` a partir de la siguiente información:

"""
LTI es una startup que conecta candidatos con empresas, que quiere desarrollar el ATS (Applicant-Tracking System) del futuro. Un sistema de este tipo está descrito en la imagen @docs/spec/ATS.avif:

1. Planificación y Difusión
En esta fase inicial, el software actúa como una herramienta de creación y marketing de talento.  
Creación de Puestos (Creating Jobs): Permite a los reclutadores definir perfiles, requisitos y descripciones de cargo de forma estandarizada.  
Multidifusión (Job Posting): Con un solo clic, el ATS publica la vacante en múltiples canales: portales de empleo (LinkedIn, Indeed), redes sociales y la propia página de "Carreras" de la empresa.

2. Captación y Gestión de Candidatos
El sistema centraliza toda la "materia prima" del reclutamiento en una sola base de datos.  
Recepción de Solicitudes: Recopila automáticamente los CVs y datos de contacto, eliminando la necesidad de revisar correos electrónicos dispersos.  
Cribado Automático (Applications Reviewed): Mediante algoritmos o palabras clave, el software filtra los perfiles que no cumplen con los requisitos mínimos, ahorrando horas de revisión manual.

3. Evaluación y Seguimiento
Aquí el ATS se convierte en una herramienta de colaboración y evaluación técnica.  
Pruebas en Línea (Online Tests): Muchos ATS se integran con plataformas de psicometría o retos técnicos (como de programación) para calificar las habilidades del candidato de forma objetiva.  
Gestión de Entrevistas (Interviews Scheduled): Sincroniza calendarios (Google o Outlook) para agendar citas con los candidatos y los paneles de entrevistadores, enviando recordatorios automáticos a ambas partes.

4. Finalización del Ciclo
El software facilita el cierre del proceso y la transición al equipo de Recursos Humanos.  
Selección y Contratación (Selected Applicants are Hired): Gestiona la oferta formal, permite la firma digital de contratos y almacena el expediente del nuevo empleado.  
Análisis y Reportes: Aunque no se detalla en el gráfico, un buen ATS genera métricas sobre el tiempo medio de contratación y la efectividad de las fuentes de reclutamiento.
"""

Sigue las instrucciones definidas en la documentación existente, principalmente en el archivo @docs/spec/README.md. Completa los archivos faltantes o complementa con la información necesaria a partir de las mejores prácticas de SDD y teniendo en mente que las funcionalidades las vamos a desarrollar con agentes de inteligencia artificial expertos en desarrollo de software.
Pregúntame si tienes alguna duda y NO alteres otra carpeta adicional a `spec/`.

---

1. Debes ser multi-empresa desde el principio.
2. Para fase posterior.
3. ES + EN.

---

Hemos creado la carpeta `docs/` para la documentación de este proyecto pensando en usar SDD. Sin embargo, encontré OpenSpec (https://github.com/Fission-AI/OpenSpec ) que es un framework desarrollado para SDD.
Acabé de instalarlo y lo inicié para este proyecto.

Ayúdame a migrar lo que hemos documentado en la carpeta `docs/` a la carpeta `openspec/`, la cuál fue creada por el framework de modo que pueda continuar usando openspec de aquí en adelante.

---

Ahora, ¿con cuál comando lanzaría la implementación de la historia de usuario @openspec/specs/ats-user-story-us-004001/spec.md, que ya está especificada y contiene las tareas técnicas detalladas que debe implementar el agente IA?

---

/openspec-propose  @docs/requirements/user-stories/US-004001-agregar-candidato-al-sistema.md 

---

/opsx-apply 

---

Cómo pruebo el funcionamiento de este proyecto? Explícame cómo inicio la base de datos, el backend y el frontend, en que orden, y con cuáles comandos. Sé detallado.

---

He seguido los pasos para ejecutar la aplicación y probarla manualmente. Seguí estos pasos:
-  ir a “Add candidate” / “Añadir candidato”
- rellenar el formulario
- enviar

Salió el error:
"Please fix the highlighted fields.: Unknown organization id."

En la especificación, @docs/requirements/user-stories/US-004001-agregar-candidato-al-sistema.md, estaba definido que los candidatos no están relacionados con las organizaciones, pues un candidato es una persona que está buscando una vacante en una organización, cuando se registra no necesariamente pertenece a una organización y puede aplicar a vacantes de varias organizaciones.

Revisa a fondo, siguiendo el flujo de OpenSpec, y corrige este error.

---

Probé de nuevo y mostró grabado exitoso.
Cómo consulto la bd para saber que sio grabó el candidato?

---

/openspec-verify-change 

---

/openspec-archive-change pero antes actualiza @openspec/changes/us-004001-manual-candidate-intake/design.md con la decisión mencionada.

---

/openspec-propose mejora la interfase de usuario dándole un estilo tipo "Material Design". No agregues ninguna funcionalidad nueva.

---

/opsx-apply 

---

/openspec-archive-change 