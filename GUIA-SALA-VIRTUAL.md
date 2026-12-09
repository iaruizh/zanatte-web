# Guía de la Sala Virtual — zanatte.com.co/sala-virtual

La página muestra la bienvenida, el horario, las recomendaciones y el botón
**"Entrar a la meditación"**. Ese botón abre la sala de Jitsi Meet en una pestaña
nueva, con el **micrófono silenciado** y la **cámara apagada**. En el celular se
puede entrar desde el navegador, sin instalar nada; quien prefiera la app tiene
el enlace "Abrir en Jitsi Meet".

- Enlace directo de la sala: `https://meet.jit.si/ZanatteSalaVirtual-xkgL8HnbZ5eu64`
- Archivos: `app/sala-virtual/` (página) y `app/home-content.ts` (enlace en el menú).

---

## 1. Publicar la página

La web se publica sola en Vercel cada vez que los cambios suben a GitHub
(repositorio `iaruizh/zanatte-web`, rama `main`).

**Opción fácil:** pídele a Claude *"sube los cambios de la web de Zanatte"*.

**Opción manual** (PowerShell, dentro de la carpeta `zanatte-web`):

```powershell
git add app/sala-virtual app/home-content.ts GUIA-SALA-VIRTUAL.md
git commit -m "Agregar pagina Sala Virtual"
git push
```

En 1 o 2 minutos queda en línea en **https://zanatte.com.co/sala-virtual**.
Puedes ver el avance en vercel.com → proyecto zanatte-web → Deployments.

---

## 2. Iniciar la sala como anfitrión (cada día de meditación)

> En meet.jit.si la sala se abre solo cuando entra alguien con cuenta
> (Google, GitHub o Facebook). Quien llega antes que tú ve "Esperando al
> anfitrión" y entra en cuanto llegas.

1. Abre **zanatte.com.co/sala-virtual** y toca **Entrar a la meditación**.
2. Escribe tu nombre y toca **Unirse**.
3. Toca **"Soy el anfitrión"** (o *Iniciar sesión*) y entra con tu cuenta de Google.
4. Ya dentro, abre **Opciones de seguridad**:
   - **Computador:** el ícono del escudo 🛡️ en la barra de abajo, o **⋯ → Opciones de seguridad**.
   - **Celular:** **⋯ (Más) → Opciones de seguridad**.
5. Activa **"Sala de espera"** (lobby) si quieres aprobar a cada persona.
6. Toca **"Agregar contraseña"**, escríbela y confirma con **Agregar** / **Guardar**.
7. Envía la contraseña por el grupo de WhatsApp.

**Cómo funcionan juntas:**
- **Solo contraseña:** entra quien la escriba bien.
- **Contraseña + sala de espera:** quien escribe la contraseña entra directo; quien
  no la sabe toca "Pedir acceso" y tú lo apruebas o rechazas desde el aviso que
  aparece (o en **Participantes**).
- **Solo sala de espera:** apruebas a cada persona una por una.

**Durante la meditación:**
- **Participantes → Silenciar a todos** si alguien deja el micrófono abierto.
- En **⋯ → Ajustes → Moderador** puedes marcar *"Todos empiezan silenciados"* y
  *"Todos empiezan con la cámara apagada"* como refuerzo.
- Al terminar: **Colgar → Terminar la reunión para todos**.

---

## 3. Cambiar la contraseña

La contraseña **dura mientras la sala está abierta**. Cuando todos salen, la
sala se cierra y la contraseña se borra. Por eso hay que activarla **en cada
sesión** (paso 6 de arriba), y cambiarla es tan simple como **escribir una nueva
ese día** y mandarla al grupo de WhatsApp.

Para cambiarla en plena sesión: **Opciones de seguridad → Editar** (o quitarla y
agregar otra). Quienes ya están dentro no salen.

> La contraseña **no** está escrita en la página web, así que no hay que
> volver a publicar nada para cambiarla.

---

## 4. Cambiar el horario o el nombre de la sala

Todo está en un solo archivo, al principio, en la **ZONA EDITABLE**:
`app/sala-virtual/sala-content.ts`

```ts
export const SALA_JITSI = 'ZanatteSalaVirtual-xkgL8HnbZ5eu64'

export const HORARIO = [
  {
    nombre: 'Meditación nocturna',
    detalle: 'Lunes a viernes',
    dias: [1, 2, 3, 4, 5],   // 0 domingo, 1 lunes … 6 sábado
    inicio: '21:30',         // formato 24 h
    fin: '22:15',
  },
]

export const NOTA_HORARIO = 'Hora de Colombia. Puedes entrar desde 10 minutos antes.'
```

- **Agregar otra meditación** (ej. sábados en la mañana): copia el bloque `{ … },`
  y cambia los datos.
- El aviso de arriba (**"Próxima: hoy · 9:30 p. m."** / **"En curso ahora"**) se
  calcula solo con este horario, en hora de Colombia.
- **Cambiar el nombre de la sala:** cambia `SALA_JITSI`. Usa algo largo y difícil
  de adivinar, solo letras, números y guiones. El enlace viejo deja de servir,
  así que avisa al grupo.

Después de editar, vuelve a **publicar** (sección 1). También puedes pedírselo
a Claude: *"cambia el horario de la Sala Virtual a …"*.

---

## 5. Si alguien no puede entrar

- La página tiene el botón **"Pedir ayuda por WhatsApp"** (314 411 4302).
- En el celular, si el navegador no deja usar el micrófono, que pruebe con
  **Chrome** (Android) o **Safari** (iPhone), o con la app **Jitsi Meet**.
- Si la página dice "Esperando al anfitrión", es que aún no has entrado tú.
