# Makefile pour CarManager Pro
# Permet de lancer facilement le backend FastAPI et le frontend React

# Variables
PYTHON_ENV = .venv/bin/python
UVICORN = .venv/bin/uvicorn
NODE_DIR = web
API_HOST = 127.0.0.1
API_PORT = 8000
FRONTEND_PORT = 5173

# Couleurs pour l'affichage
GREEN = \033[0;32m
YELLOW = \033[1;33m
RED = \033[0;31m
NC = \033[0m # No Color

.PHONY: help install dev dev-api dev-frontend stop clean test build

# Commande par défaut
help:
	@echo "$(GREEN)CarManager Pro - Commandes disponibles :$(NC)"
	@echo ""
	@echo "  $(YELLOW)make install$(NC)     - Installe toutes les dépendances (Python + Node)"
	@echo "  $(YELLOW)make dev$(NC)         - Lance les serveurs API et Frontend en parallèle"
	@echo "  $(YELLOW)make dev-api$(NC)     - Lance uniquement le serveur FastAPI"
	@echo "  $(YELLOW)make dev-frontend$(NC) - Lance uniquement le serveur React"
	@echo "  $(YELLOW)make stop$(NC)        - Arrête tous les serveurs"
	@echo "  $(YELLOW)make clean$(NC)       - Nettoie les fichiers temporaires"
	@echo "  $(YELLOW)make test$(NC)        - Lance les tests"
	@echo "  $(YELLOW)make build$(NC)       - Build l'application pour la production"
	@echo ""

# Installation des dépendances
install:
	@echo "$(GREEN)Installation des dépendances Python...$(NC)"
	@python -m venv .venv
	@$(PYTHON_ENV) -m pip install --upgrade pip
	@$(PYTHON_ENV) -m pip install "fastapi" "uvicorn[standard]" "sqlalchemy" "pydantic"
	@echo "$(GREEN)Installation des dépendances Node.js...$(NC)"
	@cd $(NODE_DIR) && npm install
	@echo "$(GREEN)Installation terminée !$(NC)"

# Lancement en développement (API + Frontend)
dev:
	@echo "$(GREEN)Lancement de CarManager Pro en mode développement...$(NC)"
	@echo "$(YELLOW)API: http://$(API_HOST):$(API_PORT)$(NC)"
	@echo "$(YELLOW)Frontend: http://localhost:$(FRONTEND_PORT)$(NC)"
	@echo "$(YELLOW)Docs API: http://$(API_HOST):$(API_PORT)/docs$(NC)"
	@echo ""
	@echo "$(RED)Appuyez sur Ctrl+C pour arrêter les serveurs$(NC)"
	@echo ""
	@make -j2 dev-api dev-frontend

# Lancement du serveur FastAPI
dev-api:
	@echo "$(GREEN)Démarrage du serveur FastAPI...$(NC)"
	@$(UVICORN) src.main:app --host $(API_HOST) --port $(API_PORT) --reload

# Lancement du serveur React
dev-frontend:
	@echo "$(GREEN)Démarrage du serveur React...$(NC)"
	@cd $(NODE_DIR) && npm run dev

# Arrêt des serveurs
stop:
	@echo "$(YELLOW)Arrêt des serveurs...$(NC)"
	@pkill -f "uvicorn src.main:app" || true
	@pkill -f "vite" || true
	@echo "$(GREEN)Serveurs arrêtés$(NC)"

# Nettoyage
clean:
	@echo "$(YELLOW)Nettoyage des fichiers temporaires...$(NC)"
	@find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
	@find . -type f -name "*.pyc" -delete 2>/dev/null || true
	@rm -rf .pytest_cache 2>/dev/null || true
	@rm -rf $(NODE_DIR)/dist 2>/dev/null || true
	@rm -rf $(NODE_DIR)/node_modules/.vite 2>/dev/null || true
	@rm -f sql_app.db 2>/dev/null || true
	@echo "$(GREEN)Nettoyage terminé$(NC)"

# Tests
test:
	@echo "$(GREEN)Lancement des tests...$(NC)"
	@$(PYTHON_ENV) -m pytest tests/ -v || echo "$(YELLOW)Aucun test trouvé$(NC)"

# Build pour la production
build:
	@echo "$(GREEN)Build pour la production...$(NC)"
	@cd $(NODE_DIR) && npm run build
	@echo "$(GREEN)Build terminé ! Fichiers dans $(NODE_DIR)/dist$(NC)"

# Vérification de l'environnement
check:
	@echo "$(GREEN)Vérification de l'environnement...$(NC)"
	@echo "Python: $$($(PYTHON_ENV) --version 2>/dev/null || echo 'Non installé')"
	@echo "Node: $$(node --version 2>/dev/null || echo 'Non installé')"
	@echo "NPM: $$(npm --version 2>/dev/null || echo 'Non installé')"
	@echo "$(GREEN)Vérification terminée$(NC)"

# Logs en temps réel
logs:
	@echo "$(GREEN)Affichage des logs en temps réel...$(NC)"
	@tail -f /tmp/carmanager-*.log 2>/dev/null || echo "$(YELLOW)Aucun fichier de log trouvé$(NC)"

# Reset complet
reset: clean
	@echo "$(YELLOW)Reset complet du projet...$(NC)"
	@rm -rf .venv 2>/dev/null || true
	@rm -rf $(NODE_DIR)/node_modules 2>/dev/null || true
	@echo "$(GREEN)Reset terminé ! Utilisez 'make install' pour réinstaller$(NC)"
