# Conectar Premiere (probado el 25/11/2026: Windows 10, Premiere 27.0, Node 22)

La herramienta declara soporte hasta Premiere 2026; con 27.0 la conexión funcionó. Registrar o cambiar la configuración es una modificación persistente: **pedí permiso** antes.

## Instalación

```powershell
npx --yes premiere-pro-mcp@1.31.0 --install-cep
```

```powershell
npx --yes premiere-pro-mcp@1.31.0 --doctor
```

El instalador habilita extensiones CEP sin firma (`PlayerDebugMode`). El conector permite ejecutar scripts dentro de Premiere: avisalo.

## Carpeta puente (el problema que apareció)

El servidor y el panel se comunican por archivos. La carpeta por defecto (`%TEMP%\premiere-mcp-bridge`) **fue rechazada**: tenía otro dueño y `Temp` daba permisos de modificación a cuentas de otra herramienta (`CodexSandboxUsers`). El servidor se cerraba con «Fatal error: Error».

1. Diagnóstico y creación de una carpeta privada con los permisos correctos:

```powershell
node scripts/carpeta-puente.mjs
```

```powershell
node scripts/carpeta-puente.mjs --crear
```

2. Registrar en Claude apuntando ahí (`claude.cmd`, no `claude`: PowerShell puede comerse el `--`; en Windows hace falta `cmd /c`):

```powershell
claude.cmd mcp add --scope user premiere-pro -e "PREMIERE_TEMP_DIR=$env:USERPROFILE\premiere-mcp-bridge" -- cmd /c npx --yes premiere-pro-mcp@1.31.0
```

Si ya existe: `claude.cmd mcp remove premiere-pro -s user` y volver a agregar.

3. En Premiere: abrir proyecto y secuencia → **Window > Extensions > MCP for Adobe Premiere Pro** → poner la misma carpeta en «Temp Directory» → **Save** → **Stop** → **Start**.
4. Sesión nueva de Claude → `verify_premiere_connection` (solo lectura). Debe dar `ready`.

No toques los permisos de `Temp` ni los de otras herramientas.

## Fallas

| Síntoma | Causa probable |
|---|---|
| `claude mcp get` dice «Failed to connect» | Carpeta puente rechazada o Node viejo |
| «Command timed out after 30000ms» | Premiere cerrado, panel detenido, carpeta distinta, o un diálogo modal abierto en Premiere. Mirar la fecha de `bridge-heartbeat.json` (debe actualizarse cada pocos segundos) |
| Las herramientas no aparecen | La sesión es anterior al registro |
