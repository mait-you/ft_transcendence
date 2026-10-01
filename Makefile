NAME            = my_app
COMPOSE_FILE    = compose.yaml
SSL_DIR         = ./nginx/ssl
CERT            = $(SSL_DIR)/app.crt
KEY             = $(SSL_DIR)/app.key

CYAN            = \033[0;36m
GREEN           = \033[0;32m
YELLOW          = \033[0;33m
RED             = \033[0;31m
RESET           = \033[0m

.PHONY: all up down restart certs logs clean fclean re

all: certs up

certs: $(CERT) $(KEY)

$(CERT) $(KEY):
	@mkdir -p $(SSL_DIR)
	@if [ ! -f $(CERT) ] || [ ! -f $(KEY) ]; then \
		printf "$(CYAN)[SSL]$(RESET) Generating self-signed certificates...\n"; \
		openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
			-keyout $(KEY) \
			-out $(CERT) \
			-subj "/CN=localhost" \
			-addext "subjectAltName=DNS:localhost,IP:127.0.0.1" > /dev/null 2>&1; \
		chmod 600 $(KEY); \
		chmod 644 $(CERT); \
		printf "$(GREEN)[SSL]$(RESET) Certificates successfully created in $(SSL_DIR)/\n"; \
	else \
		printf "$(YELLOW)[SSL]$(RESET) Certificates already exist. Skipping generation.\n"; \
	fi

up:
	@printf "$(CYAN)[DOCKER]$(RESET) Starting containers for $(NAME)...\n"
	@docker compose -f $(COMPOSE_FILE) up -d > /dev/null 2>&1
	@printf "$(GREEN)[DOCKER]$(RESET) Containers are up and running.\n"

down:
	@printf "$(YELLOW)[DOCKER]$(RESET) Stopping containers...\n"
	@docker compose -f $(COMPOSE_FILE) down > /dev/null 2>&1
	@printf "$(GREEN)[DOCKER]$(RESET) Containers stopped and removed.\n"

restart:
	@printf "$(CYAN)[DOCKER]$(RESET) Restarting containers...\n"
	@docker compose -f $(COMPOSE_FILE) restart > /dev/null 2>&1
	@printf "$(GREEN)[DOCKER]$(RESET) Containers restarted.\n"

logs:
	@docker compose -f $(COMPOSE_FILE) logs -f

clean: down
	@printf "$(YELLOW)[DOCKER]$(RESET) Pruning unused system data...\n"
	@docker system prune -f > /dev/null 2>&1
	@printf "$(GREEN)[DOCKER]$(RESET) Clean complete.\n"

fclean: down
	@printf "$(RED)[PURGE]$(RESET) Removing all containers, networks, volumes, and certificates...\n"
	@docker system prune -af --volumes > /dev/null 2>&1
	@rm -rf $(SSL_DIR)
	@printf "$(GREEN)[PURGE]$(RESET) Full cleanup completed.\n"

re: fclean all