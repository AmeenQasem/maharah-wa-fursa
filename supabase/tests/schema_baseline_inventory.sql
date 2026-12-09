-- Read-only verification of the 2026-12-09 baseline; run after rebuilding.
-- Each row must return matches_live = true. No application rows are read.
WITH actual AS (
SELECT 'tables' AS kind, count(*) AS objects, md5(string_agg(concat_ws('|',c.relname,c.relrowsecurity,c.relforcerowsecurity,pg_get_userbyid(c.relowner),a.attnum,a.attname,format_type(a.atttypid,a.atttypmod),a.attnotnull,pg_get_expr(d.adbin,d.adrelid)), E'\n' ORDER BY c.relname,a.attnum)) AS fingerprint FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace JOIN pg_attribute a ON a.attrelid=c.oid AND a.attnum>0 AND NOT a.attisdropped LEFT JOIN pg_attrdef d ON d.adrelid=c.oid AND d.adnum=a.attnum WHERE n.nspname='public' AND c.relkind='r'
UNION ALL SELECT 'constraints',count(*),md5(string_agg(concat_ws('|',c.relname,k.conname,pg_get_constraintdef(k.oid,true)), E'\n' ORDER BY c.relname,k.conname)) FROM pg_constraint k JOIN pg_class c ON c.oid=k.conrelid JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public'
UNION ALL SELECT 'indexes',count(*),md5(string_agg(indexdef,E'\n' ORDER BY indexname)) FROM pg_indexes WHERE schemaname='public'
UNION ALL SELECT 'functions',count(*),md5(string_agg(pg_get_functiondef(p.oid)||pg_get_userbyid(p.proowner),E'\n' ORDER BY p.proname)) FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.prokind='f'
UNION ALL SELECT 'policies',count(*),md5(string_agg(to_jsonb(p)::text,E'\n' ORDER BY tablename,policyname)) FROM pg_policies p WHERE schemaname='public'
UNION ALL SELECT 'table_grants',count(*),md5(string_agg(concat_ws('|',c.relname,CASE WHEN x.grantee=0 THEN 'PUBLIC' ELSE pg_get_userbyid(x.grantee) END,x.privilege_type,x.is_grantable),E'\n' ORDER BY c.relname,CASE WHEN x.grantee=0 THEN 'PUBLIC' ELSE pg_get_userbyid(x.grantee) END,x.privilege_type)) FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace CROSS JOIN LATERAL aclexplode(coalesce(c.relacl,acldefault('r',c.relowner))) x WHERE n.nspname='public' AND c.relkind='r'
UNION ALL SELECT 'function_grants',count(*),md5(string_agg(concat_ws('|',p.proname,CASE WHEN x.grantee=0 THEN 'PUBLIC' ELSE pg_get_userbyid(x.grantee) END,x.privilege_type,x.is_grantable),E'\n' ORDER BY p.proname,CASE WHEN x.grantee=0 THEN 'PUBLIC' ELSE pg_get_userbyid(x.grantee) END,x.privilege_type)) FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace CROSS JOIN LATERAL aclexplode(coalesce(p.proacl,acldefault('f',p.proowner))) x WHERE n.nspname='public' AND p.prokind='f'
UNION ALL SELECT 'triggers',count(*),md5(string_agg(pg_get_triggerdef(t.oid,true)||t.tgenabled::text,E'\n' ORDER BY t.tgname)) FROM pg_trigger t JOIN pg_proc p ON p.oid=t.tgfoid JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND NOT t.tgisinternal
UNION ALL SELECT 'enums',count(*),md5(string_agg(concat_ws('|',t.typname,e.enumlabel,e.enumsortorder),E'\n' ORDER BY t.typname,e.enumsortorder)) FROM pg_type t JOIN pg_namespace n ON n.oid=t.typnamespace JOIN pg_enum e ON e.enumtypid=t.oid WHERE n.nspname='public'
), expected(kind, objects, fingerprint) AS (VALUES
('tables',61,'13d12bd7e2eafda792197539cb3d7d2c'),
('constraints',32,'464301d270cb6bfe3c414ef231e76236'),
('indexes',15,'1c93bb1cf6bd0d4edd4249256a7793ee'),
('functions',6,'152816d6b5da74abddc65242e100f964'),
('policies',22,'7d0ceb7cb5eb9e944a9be4ca7e4ae365'),
('table_grants',244,'961db7f342182e61d01ccee8a471b1aa'),
('function_grants',16,'04f303c21a92340ab80d0d92d456b14d'),
('triggers',1,'75d3e33811fe795bf37daf70a5e53920'),
('enums',3,'03222f49d2c4311b9fc9166ef5d62b82')
)
SELECT expected.kind, actual.objects, actual.fingerprint,
  actual.objects = expected.objects AND actual.fingerprint = expected.fingerprint AS matches_live
FROM expected LEFT JOIN actual USING (kind)
ORDER BY expected.kind;
