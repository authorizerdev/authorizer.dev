import type { DATABASE_SITES } from "./links";

/**
 * The databases Authorizer can use, with the flags that select each one. The
 * flags mirror docs.authorizer.dev/core/databases; change both together.
 * `img` is omitted where we have no logo file; the name is shown instead.
 */
export const DATABASES: { label: keyof typeof DATABASE_SITES; img?: string; flags: string }[] = [
  {
    label: "PostgreSQL",
    img: "/images/db/postgresql.svg",
    flags: `--database-type=postgres \\
--database-url="postgres://USER:PASSWORD@HOST:5432/DATABASE"`,
  },
  {
    label: "MySQL",
    img: "/images/db/mysql.svg",
    flags: `--database-type=mysql \\
--database-url="USER:PASSWORD@tcp(HOST:3306)/DATABASE"`,
  },
  {
    label: "MongoDB",
    img: "/images/db/mongodb.svg",
    flags: `--database-type=mongodb \\
--database-url="mongodb://HOST:27017" \\
--database-name=authorizer`,
  },
  {
    label: "SQLite",
    img: "/images/db/sqlite.png",
    flags: `--database-type=sqlite \\
--database-url=/authorizer/data/data.db`,
  },
  {
    label: "MariaDB",
    img: "/images/db/mariadb.svg",
    flags: `--database-type=mariadb \\
--database-url="USER:PASSWORD@tcp(HOST:3306)/DATABASE"`,
  },
  {
    label: "SQL Server",
    img: "/images/db/sqlServer.svg",
    flags: `--database-type=sqlserver \\
--database-url="sqlserver://USER:PASSWORD@HOST:1433?database=DATABASE"`,
  },
  {
    label: "AWS DynamoDB",
    img: "/images/db/aws_dynamodb.png",
    flags: `--database-type=dynamodb \\
--aws-region=REGION \\
--aws-access-key-id=ACCESS_KEY \\
--aws-secret-access-key=SECRET`,
  },
  {
    label: "CockroachDB",
    img: "/images/db/cockroachdb.png",
    flags: `--database-type=cockroachdb \\
--database-url="postgres://USER:PASSWORD@HOST:26257/DATABASE"`,
  },
  {
    label: "PlanetScale",
    flags: `--database-type=planetscale \\
--database-url="USER:PASSWORD@tcp(HOST:3306)/DATABASE"`,
  },
  {
    label: "YugaByte",
    img: "/images/db/yugabyteLogo.png",
    flags: `--database-type=yugabyte \\
--database-url="postgres://USER:PASSWORD@HOST:5433/DATABASE"`,
  },
  {
    label: "libSQL (Turso)",
    flags: `--database-type=libsql \\
--database-url="libsql://YOUR-DB.turso.io?authToken=TOKEN"`,
  },
  {
    label: "Cassandra",
    img: "/images/db/cassandra.svg",
    flags: `--database-type=cassandradb \\
--database-host="HOST" \\
--database-username="USER" \\
--database-password="PASSWORD"`,
  },
  {
    label: "Scylla",
    img: "/images/db/scylla.svg",
    flags: `--database-type=scylladb \\
--database-host="HOST_1,HOST_2,HOST_3" \\
--database-username="USER" \\
--database-password="PASSWORD"`,
  },
  {
    label: "Couchbase",
    img: "/images/db/couchbase.png",
    flags: `--database-type=couchbase \\
--database-url="couchbase://HOST" \\
--database-username="USER" \\
--database-password="PASSWORD" \\
--couchbase-bucket=authorizer`,
  },
  {
    label: "ArangoDB",
    img: "/images/db/arangodb.svg",
    flags: `--database-type=arangodb \\
--database-url="https://USER:PASSWORD@HOST:8529" \\
--database-name=authorizer`,
  },
  {
    label: "SurrealDB",
    img: "/images/db/surrealdb.svg",
    flags: `--database-type=surrealdb \\
--database-url="https://HOST" \\
--database-username="USER" \\
--database-password="PASSWORD" \\
--database-name=authorizer`,
  },
  {
    label: "SereneDB",
    img: "/images/db/serenedb.svg",
    flags: `--database-type=serenedb \\
--database-url="postgres://USER:PASSWORD@HOST:7890/DATABASE"`,
  },
];
