-- Cartografia Ambiental y Artistica (/cartografia).
-- La app crea esta tabla sola la primera vez (lib/cartografia.ts). Se deja aqui como referencia.
CREATE TABLE IF NOT EXISTS carto_puntos (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre       TEXT NOT NULL,
  tipo         TEXT NOT NULL,              -- Persona / Colectivo / Organización / Lugar
  campo        TEXT NOT NULL,              -- Ambiental / Artístico / Ambos
  linea        TEXT NOT NULL,              -- línea de trabajo
  saberes      TEXT NOT NULL DEFAULT '',   -- saberes, habilidades o artes, separados por coma
  aporta       TEXT NOT NULL DEFAULT '',   -- cómo puede aportar al grupo, separados por « · »
  descripcion  TEXT NOT NULL DEFAULT '',
  municipio    TEXT NOT NULL,
  barrio       TEXT NOT NULL DEFAULT '',
  lat          DOUBLE PRECISION,           -- opcional (ubicación exacta)
  lon          DOUBLE PRECISION,
  telefono     TEXT NOT NULL DEFAULT '',
  correo       TEXT NOT NULL DEFAULT '',
  web          TEXT NOT NULL DEFAULT '',
  visibilidad  TEXT NOT NULL DEFAULT 'Solo el grupo',   -- Solo el grupo / Público
  autoriza     BOOLEAN NOT NULL,           -- autorización Ley 1581 de 2012
  estado       TEXT NOT NULL DEFAULT 'pendiente',       -- pendiente / aprobado / oculto
  creado       TIMESTAMPTZ NOT NULL DEFAULT now(),
  revisado     TIMESTAMPTZ
);
