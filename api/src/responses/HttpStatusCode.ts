/**
 * Códigos de status de resposta do protocolo HTTP.
 * @see {@link https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status}
 */
enum HttpStatusCode {

    // ───────────── 1xx: Informativos ─────────────

    /**
     * O servidor recebeu os cabeçalhos e o cliente pode enviar o corpo da requisição.
     */
    CONTINUE = 100,

    /**
     * O servidor aceitou o pedido do cliente para trocar de protocolo.
     */
    SWITCHING_PROTOCOLS = 101,

    /**
     * (WebDAV, obsoleto) A requisição foi recebida e ainda está sendo processada.
     */
    PROCESSING = 102,

    /**
     * Envia cabeçalhos antecipados para o cliente começar a pré-carregar recursos.
     */
    EARLY_HINTS = 103,

    // ───────────── 2xx: Sucesso ─────────────

    /**
     * A requisição foi bem-sucedida.
     */
    OK = 200,

    /**
     * A requisição foi atendida e um novo recurso foi criado.
     */
    CREATED = 201,

    /**
     * A requisição foi aceita, mas o processamento ainda não terminou.
     */
    ACCEPTED = 202,

    /**
     * A resposta foi modificada por um intermediário em relação à origem.
     */
    NON_AUTHORITATIVE_INFORMATION = 203,

    /**
     * Sucesso, sem conteúdo para retornar.
     */
    NO_CONTENT = 204,

    /**
     * Sucesso; o cliente deve limpar o formulário ou a visualização atual.
     */
    RESET_CONTENT = 205,

    /**
     * Retorna apenas parte do recurso, conforme o cabeçalho Range.
     */
    PARTIAL_CONTENT = 206,

    /**
     * (WebDAV) A resposta traz o status de várias operações.
     */
    MULTI_STATUS = 207,

    /**
     * (WebDAV) Os membros já foram listados antes na mesma resposta.
     */
    ALREADY_REPORTED = 208,

    /**
     * O retorno é o resultado de transformações aplicadas ao recurso.
     */
    IM_USED = 226,

    // ───────────── 3xx: Redirecionamento ─────────────

    /**
     * Há mais de uma opção de resposta para o recurso.
     */
    MULTIPLE_CHOICES = 300,

    /**
     * O recurso mudou de URL permanentemente.
     */
    MOVED_PERMANENTLY = 301,

    /**
     * O recurso está temporariamente em outra URL.
     */
    FOUND = 302,

    /**
     * A resposta deve ser obtida em outra URL usando GET.
     */
    SEE_OTHER = 303,

    /**
     * O recurso não mudou; o cliente pode usar a versão em cache.
     */
    NOT_MODIFIED = 304,

    /**
     * (Obsoleto) O recurso deveria ser acessado por um proxy.
     */
    USE_PROXY = 305,

    /**
     * Redirecionamento temporário que mantém o método e o corpo.
     */
    TEMPORARY_REDIRECT = 307,

    /**
     * Redirecionamento permanente que mantém o método e o corpo.
     */
    PERMANENT_REDIRECT = 308,

    // ───────────── 4xx: Erros do cliente ─────────────

    /**
     * A requisição é inválida ou está malformada.
     */
    BAD_REQUEST = 400,

    /**
     * Falta autenticação ou as credenciais são inválidas.
     */
    UNAUTHORIZED = 401,

    /**
     * Reservado para uso relacionado a pagamentos.
     */
    PAYMENT_REQUIRED = 402,

    /**
     * O servidor entendeu a requisição, mas recusa o acesso.
     */
    FORBIDDEN = 403,

    /**
     * O recurso não foi encontrado.
     */
    NOT_FOUND = 404,

    /**
     * O método HTTP não é permitido para este recurso.
     */
    METHOD_NOT_ALLOWED = 405,

    /**
     * Não há representação compatível com os cabeçalhos Accept.
     */
    NOT_ACCEPTABLE = 406,

    /**
     * É preciso se autenticar no proxy.
     */
    PROXY_AUTHENTICATION_REQUIRED = 407,

    /**
     * O servidor cansou de esperar pela requisição.
     */
    REQUEST_TIMEOUT = 408,

    /**
     * A requisição conflita com o estado atual do recurso.
     */
    CONFLICT = 409,

    /**
     * O recurso foi removido permanentemente.
     */
    GONE = 410,

    /**
     * O cabeçalho Content-Length é obrigatório.
     */
    LENGTH_REQUIRED = 411,

    /**
     * Uma pré-condição enviada nos cabeçalhos falhou.
     */
    PRECONDITION_FAILED = 412,

    /**
     * O corpo da requisição é grande demais.
     */
    CONTENT_TOO_LARGE = 413,

    /**
     * A URI é longa demais.
     */
    URI_TOO_LONG = 414,

    /**
     * O tipo de mídia enviado não é suportado.
     */
    UNSUPPORTED_MEDIA_TYPE = 415,

    /**
     * O intervalo pedido no cabeçalho Range não pode ser atendido.
     */
    RANGE_NOT_SATISFIABLE = 416,

    /**
     * O servidor não consegue cumprir o cabeçalho Expect.
     */
    EXPECTATION_FAILED = 417,

    /**
     * Piada de 1º de abril: o servidor é um bule de chá e não faz café.
     */
    IM_A_TEAPOT = 418,

    /**
     * A requisição foi enviada a um servidor que não pode respondê-la.
     */
    MISDIRECTED_REQUEST = 421,

    /**
     * A sintaxe está correta, mas o conteúdo não pode ser processado.
     */
    UNPROCESSABLE_CONTENT = 422,

    /**
     * (WebDAV) O recurso está bloqueado.
     */
    LOCKED = 423,

    /**
     * (WebDAV) Falhou porque uma operação anterior falhou.
     */
    FAILED_DEPENDENCY = 424,

    /**
     * O servidor não quer processar uma requisição que pode ser repetida.
     */
    TOO_EARLY = 425,

    /**
     * O cliente precisa mudar para outro protocolo.
     */
    UPGRADE_REQUIRED = 426,

    /**
     * O servidor exige que a requisição seja condicional.
     */
    PRECONDITION_REQUIRED = 428,

    /**
     * Muitas requisições em pouco tempo (rate limit).
     */
    TOO_MANY_REQUESTS = 429,

    /**
     * Os cabeçalhos são grandes demais.
     */
    REQUEST_HEADER_FIELDS_TOO_LARGE = 431,

    /**
     * Recurso indisponível por motivos legais.
     */
    UNAVAILABLE_FOR_LEGAL_REASONS = 451,

    // ───────────── 5xx: Erros do servidor ─────────────

    /**
     * Erro genérico e inesperado no servidor.
     */
    INTERNAL_SERVER_ERROR = 500,

    /**
     * O servidor não suporta a funcionalidade necessária.
     */
    NOT_IMPLEMENTED = 501,

    /**
     * O gateway recebeu uma resposta inválida do servidor de origem.
     */
    BAD_GATEWAY = 502,

    /**
     * Serviço temporariamente indisponível (sobrecarga ou manutenção).
     */
    SERVICE_UNAVAILABLE = 503,

    /**
     * O gateway não recebeu resposta a tempo.
     */
    GATEWAY_TIMEOUT = 504,

    /**
     * A versão do HTTP não é suportada.
     */
    HTTP_VERSION_NOT_SUPPORTED = 505,

    /**
     * Erro de configuração na negociação de conteúdo.
     */
    VARIANT_ALSO_NEGOTIATES = 506,

    /**
     * (WebDAV) Não há espaço para concluir a operação.
     */
    INSUFFICIENT_STORAGE = 507,

    /**
     * (WebDAV) Loop infinito detectado.
     */
    LOOP_DETECTED = 508,

    /**
     * (Obsoleto) São necessárias extensões adicionais na requisição.
     */
    NOT_EXTENDED = 510,

    /**
     * É preciso se autenticar para acessar a rede.
     */
    NETWORK_AUTHENTICATION_REQUIRED = 511,
}

export default HttpStatusCode;
