export const actionsMessages = {
	errors: {
		UNAUTHORIZED: 'Você não tem permissão para realizar esta ação.',
		UNEXPECTED: 'Ocorreu um erro inesperado ao tentar realizar esta ação. Tente mais tarde.',
		PAGE_INVALID_SLUG: 'Informe um link com letras minúsculas, números e hifens.',
		PAGE_SLUG_IN_USE: 'Esse link já está em uso. Escolha outro.',
		PAGE_ALREADY_CREATED: 'Você já tem uma página.',
		PAGE_INACTIVE: 'Sua página está inativa. Faça o upgrade para editar.',
		PROJECTS_LIMIT: 'Você atingiu o limite de projetos da sua página.',
		PAGE_SLUG_CREATE: 'Ocorreu um erro ao criar o link. Tente mais tarde.',
	},

	success: {
		PAGE_DATA_SAVED: 'Suas informações foram salvas com sucesso.',
		PAGE_SOCIAL_LINKS_SAVED: 'Seus links de redes sociais foram salvos com sucesso.',
		PAGE_CUSTOM_LINKS_SAVED: 'Seus links personalizados foram salvos com sucesso.',
		PROJECT_CREATED: 'Seu novo projeto foi criado com sucesso.',
		PROJECT_UPDATED: 'Seu projeto foi atualizado com sucesso.',
		PROJECT_DELETED: 'Seu projeto foi removido com sucesso.',
	},
} as const
