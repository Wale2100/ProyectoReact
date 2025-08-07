# 🧹 SCRIPT PARA LIMPIAR HISTORIAL DE GIT
# Remueve completamente cualquier rastro de las credenciales expuestas

Write-Host "🔄 Iniciando limpieza del historial de Git..." -ForegroundColor Yellow

# Verificar que estamos en un repositorio Git
if (-not (Test-Path ".git")) {
    Write-Host "❌ Error: No es un repositorio Git" -ForegroundColor Red
    exit 1
}

# Crear backup de la rama actual
Write-Host "📦 Creando backup..." -ForegroundColor Blue
git branch backup-before-cleanup

# Limpiar historial de archivos específicos
Write-Host "🧹 Removiendo archivos sensibles del historial..." -ForegroundColor Blue

# Remover main.jsx del historial (donde estaba la clave)
git filter-branch --force --index-filter `
"git rm --cached --ignore-unmatch src/main.jsx" `
--prune-empty --tag-name-filter cat -- --all

# Limpiar referencias y reflog
Write-Host "🗑️ Limpiando referencias..." -ForegroundColor Blue
git for-each-ref --format="%(refname)" refs/original/ | ForEach-Object { git update-ref -d $_ }
git reflog expire --expire=now --all
git gc --prune=now --aggressive

Write-Host "✅ Limpieza completada!" -ForegroundColor Green
Write-Host "⚠️  IMPORTANTE: Debes forzar el push: git push --force-with-lease origin main" -ForegroundColor Yellow
Write-Host "🔐 No olvides regenerar las claves de Firebase" -ForegroundColor Yellow
