#!/bin/bash

# Script de démarrage du projet complet

echo "🚀 Démarrage du projet Podium - Nuit de l'Info"
echo ""

# Couleurs
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé"
    exit 1
fi

echo "${GREEN}✓ Node.js détecté${NC}"

# Vérifier npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé"
    exit 1
fi

echo "${GREEN}✓ npm détecté${NC}"

# Installer les dépendances du backend
echo ""
echo "${YELLOW}Installation des dépendances du backend...${NC}"
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de l'installation des dépendances du backend"
    exit 1
fi

echo "${GREEN}✓ Dépendances du backend installées${NC}"

# Installer les dépendances du frontend
echo ""
echo "${YELLOW}Installation des dépendances du frontend...${NC}"
cd nuit-info
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de l'installation des dépendances du frontend"
    exit 1
fi

echo "${GREEN}✓ Dépendances du frontend installées${NC}"

# Instructions de démarrage
echo ""
echo "${GREEN}✓ Installation terminée!${NC}"
echo ""
echo "${YELLOW}Pour démarrer le projet:${NC}"
echo ""
echo "1. Dans un premier terminal, démarrez le backend:"
echo "   npm run dev"
echo ""
echo "2. Dans un second terminal, démarrez le frontend:"
echo "   cd nuit-info"
echo "   npm run dev"
echo ""
echo "3. Ouvrez votre navigateur sur http://localhost:3000"
echo ""
echo "💡 Le backend s'exécutera sur http://localhost:3001"
echo ""
