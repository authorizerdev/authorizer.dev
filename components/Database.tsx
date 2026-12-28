import Image from "next/image";
import ExtLink from "./ExtLink";
import { DATABASE_SITES, REFS } from "../constants/links";
import { Section } from "./ui";

/** `img` is omitted where we have no logo file; the name is shown instead. */
const databases: { label: keyof typeof DATABASE_SITES; img?: string }[] = [
  { label: "PostgreSQL", img: "/images/db/postgresql.svg" },
  { label: "MySQL", img: "/images/db/mysql.svg" },
  { label: "MongoDB", img: "/images/db/mongodb.svg" },
  { label: "SQLite", img: "/images/db/sqlite.png" },
  { label: "MariaDB", img: "/images/db/mariadb.svg" },
  { label: "SQL Server", img: "/images/db/sqlServer.svg" },
  { label: "AWS DynamoDB", img: "/images/db/aws_dynamodb.png" },
  { label: "CockroachDB", img: "/images/db/cockroachdb.png" },
  { label: "PlanetScale", img: "/images/db/planetscale.svg" },
  { label: "YugaByte", img: "/images/db/yugabyteLogo.png" },
  { label: "libSQL (Turso)" },
  { label: "Cassandra", img: "/images/db/cassandra.svg" },
  { label: "Scylla", img: "/images/db/scylla.svg" },
  { label: "Couchbase", img: "/images/db/couchbase.png" },
  { label: "ArangoDB", img: "/images/db/arangodb.svg" },
  { label: "SurrealDB", img: "/images/db/surrealdb.svg" },
  { label: "SereneDB", img: "/images/db/serenedb.svg" },
];

export default function Database() {
  return (
    <Section
      id="databases"
      title="Works with the database you already run"
      lead={
        <>
          Users and organizations are stored in any of 17 SQL, NoSQL and graph databases, so
          your backups, residency rules and access controls already cover them.{" "}
          <a
            href={`${REFS.docs}/core/databases`}
            className="font-semibold text-blue-600 underline-offset-4 hover:underline"
          >
            See connection strings
          </a>
          .
        </>
      }
    >
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-6">
        {databases.map((d) => (
          <li key={d.label} className="bg-white">
            <ExtLink
              href={DATABASE_SITES[d.label]}
              title={d.label}
              className="flex h-24 items-center justify-center p-6 transition-colors hover:bg-slate-50"
            >
              {d.img ? (
                <span className="relative block h-full w-full">
                  <Image src={d.img} alt={d.label} fill sizes="160px" className="object-contain" unoptimized={d.img.endsWith(".svg")} />
                </span>
              ) : (
                <span className="font-semibold text-slate-700">{d.label}</span>
              )}
            </ExtLink>
          </li>
        ))}
        <li className="bg-white">
          <ExtLink
            href="https://github.com/authorizerdev/authorizer/issues/new?assignees=&labels=enhancement&template=feature_request.md&title="
            className="flex h-24 items-center justify-center p-4 text-center text-sm font-semibold text-blue-600 hover:bg-slate-50"
          >
            Request a database
          </ExtLink>
        </li>
      </ul>
    </Section>
  );
}
