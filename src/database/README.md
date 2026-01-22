# Database Directory

Thư mục này quản lý **Database** (Migrations, Seeds, Configuration).

## Cấu trúc

```
database/
├── database.module.ts      # Database module configuration
├── migrations/             # TypeORM migrations
│   ├── 1234567890-CreateUsersTable.ts
│   └── ...
└── seeds/                  # Database seeds
    ├── users.seed.ts
    └── ...
```

## Best Practices

1. **Migrations**
   - Tạo migration: `npm run typeorm migration:create -- -n MigrationName`
   - Chạy migration: `npm run typeorm migration:run`
   - Revert migration: `npm run typeorm migration:revert`

2. **Seeds**
   - Tạo dữ liệu mẫu cho development
   - Chạy seeds: `npm run seed` (cần setup script)

3. **Naming conventions:**
   - Migrations: `{timestamp}-{Description}.ts`
   - Seeds: `{entity}.seed.ts`

## Lưu ý

- Migrations được version control
- Seeds chỉ dùng cho development/testing
- Không commit sensitive data trong seeds
