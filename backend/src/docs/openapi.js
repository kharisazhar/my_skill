// OpenAPI 3.0 spec for the My Skill API — served as interactive Swagger UI at /api/docs
const CONTENT_EXAMPLE = {
  _id: '6a80091edc5a502648a574f0',
  title: 'Cara Mengganti Oli Mesin Motor Sendiri di Rumah',
  slug: 'ganti-oli-motor-sendiri',
  category: 'Otomotif',
  type: 'article',
  author: 'Budi Santoso',
  excerpt: 'Panduan langkah demi langkah mengganti oli mesin motor dengan aman.',
  body: 'Mengganti oli secara rutin adalah kunci mesin motor yang awet...',
  youtubeId: '',
  thumbnailGradient: 'orange',
  readMinutes: 5,
  durationLabel: '',
  tags: ['motor', 'perawatan', 'oli'],
  createdAt: '2026-08-16T06:00:00.000Z',
  updatedAt: '2026-08-16T06:00:00.000Z',
};

module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'My Skill API',
    version: '1.0.0',
    description:
      'REST API untuk **My Skill** — platform konten praktik SMK. Auth JWT + bcrypt. ' +
      'Semua route konten & bookmark wajib login (kirim header `Authorization: Bearer <token>`).\n\n' +
      '**Demo:** `demo@myskill.id` / `password123`.',
  },
  servers: [
    { url: 'http://localhost:5050', description: 'Local (macOS pakai port 5050)' },
    { url: 'https://myskill-production.up.railway.app', description: 'Production (Railway)' },
  ],
  tags: [
    { name: 'Auth', description: 'Registrasi, login, profil' },
    { name: 'Contents', description: 'Konten (artikel/video) — terproteksi' },
    { name: 'Bookmarks', description: 'Bookmark milik pengguna — terproteksi' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '6a8159023cb4c9ddac447bb0' },
          name: { type: 'string', example: 'Budi Santoso' },
          email: { type: 'string', example: 'demo@myskill.id' },
          bookmarks: { type: 'array', items: { type: 'string' } },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
      Content: {
        type: 'object',
        example: CONTENT_EXAMPLE,
        properties: {
          _id: { type: 'string' },
          title: { type: 'string' },
          slug: { type: 'string' },
          category: { type: 'string', enum: ['Otomotif', 'Rumah', 'Kerajinan'] },
          type: { type: 'string', enum: ['article', 'video'] },
          author: { type: 'string' },
          excerpt: { type: 'string' },
          body: { type: 'string', description: 'Isi artikel (kosong untuk video)' },
          youtubeId: { type: 'string', description: 'ID video YouTube (untuk type=video)' },
          thumbnailGradient: { type: 'string' },
          readMinutes: { type: 'integer' },
          durationLabel: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiI...' },
          user: { $ref: '#/components/schemas/User' },
        },
      },
      Error: {
        type: 'object',
        properties: { message: { type: 'string', example: 'Email atau kata sandi salah' } },
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/api/health': {
      get: {
        tags: ['Auth'], summary: 'Health check', security: [],
        responses: { 200: { description: 'OK', content: { 'application/json': { example: { status: 'ok' } } } } },
      },
    },
    '/api/auth/register': {
      post: {
        tags: ['Auth'], summary: 'Daftar akun baru', security: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: {
            type: 'object', required: ['name', 'email', 'password'],
            properties: {
              name: { type: 'string', example: 'Andi' },
              email: { type: 'string', example: 'andi@mail.com' },
              password: { type: 'string', minLength: 8, example: 'password123' },
            },
          } } },
        },
        responses: {
          201: { description: 'Akun dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } } },
          409: { description: 'Email sudah terdaftar', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'], summary: 'Login', security: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: {
            type: 'object', required: ['email', 'password'],
            properties: {
              email: { type: 'string', example: 'demo@myskill.id' },
              password: { type: 'string', example: 'password123' },
            },
          } } },
        },
        responses: {
          200: { description: 'Berhasil login', content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } } },
          401: { description: 'Kredensial salah', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
    },
    '/api/auth/me': {
      get: {
        tags: ['Auth'], summary: 'Profil pengguna saat ini',
        responses: {
          200: { description: 'Profil', content: { 'application/json': { schema: { type: 'object', properties: { user: { $ref: '#/components/schemas/User' } } } } } },
          401: { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
    },
    '/api/contents': {
      get: {
        tags: ['Contents'], summary: 'Daftar konten (search + filter)',
        parameters: [
          { name: 'q', in: 'query', schema: { type: 'string' }, description: 'Kata kunci (judul/excerpt/author/tags)' },
          { name: 'category', in: 'query', schema: { type: 'string', enum: ['Semua', 'Otomotif', 'Rumah', 'Kerajinan'] } },
          { name: 'type', in: 'query', schema: { type: 'string', enum: ['article', 'video'] } },
        ],
        responses: {
          200: { description: 'Daftar konten', content: { 'application/json': { schema: {
            type: 'object', properties: { count: { type: 'integer', example: 9 }, items: { type: 'array', items: { $ref: '#/components/schemas/Content' } } },
          } } } },
          401: { description: 'Belum login', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
    },
    '/api/contents/categories': {
      get: {
        tags: ['Contents'], summary: 'Daftar kategori',
        responses: { 200: { description: 'Kategori', content: { 'application/json': { example: { categories: ['Semua', 'Otomotif', 'Rumah', 'Kerajinan'] } } } } },
      },
    },
    '/api/contents/{idOrSlug}': {
      get: {
        tags: ['Contents'], summary: 'Detail satu konten',
        parameters: [{ name: 'idOrSlug', in: 'path', required: true, schema: { type: 'string' }, example: 'ganti-oli-motor-sendiri' }],
        responses: {
          200: { description: 'Konten', content: { 'application/json': { schema: { type: 'object', properties: { item: { $ref: '#/components/schemas/Content' } } } } } },
          404: { description: 'Tidak ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
    },
    '/api/bookmarks': {
      get: {
        tags: ['Bookmarks'], summary: 'Daftar bookmark pengguna',
        responses: { 200: { description: 'Bookmark', content: { 'application/json': { schema: {
          type: 'object', properties: { count: { type: 'integer' }, items: { type: 'array', items: { $ref: '#/components/schemas/Content' } } },
        } } } } },
      },
    },
    '/api/bookmarks/{contentId}/toggle': {
      post: {
        tags: ['Bookmarks'], summary: 'Tambah/hapus bookmark',
        parameters: [{ name: 'contentId', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Status bookmark', content: { 'application/json': { example: { bookmarked: true, bookmarks: ['6a80...'], message: 'Ditambahkan ke bookmark' } } } } },
      },
    },
  },
};
