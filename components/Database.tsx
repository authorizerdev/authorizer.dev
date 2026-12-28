import Image from "next/image";
import { useState } from "react";
import { DATABASES } from "../constants/databases";
import { DATABASE_SITES, REFS } from "../constants/links";
import ExtLink from "./ExtLink";
import { Code, CopyButton, Section } from "./ui";

const link = "font-semibold text-blue-600 underline-offset-4 hover:underline";

export default function Database() {
  const [selected, setSelected] = useState(0);
  const db = DATABASES[selected];

  return (
    <Section
      id="databases"
      title="Works with the database you already run"
      lead="Pick one of 17 databases to see how to connect it. Users stay in your database, under the backups and access rules you already have."
    >
      <fieldset>
        <legend className="sr-only">Choose a database</legend>
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-t-xl border border-slate-200 bg-slate-200 lg:grid-cols-6">
          {DATABASES.map((d, i) => (
            <label
              key={d.label}
              className="relative flex h-20 cursor-pointer items-center justify-center bg-white p-3 transition-colors hover:bg-slate-50 has-[:checked]:shadow-[inset_0_0_0_3px_#1240ff] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-8 has-[:focus-visible]:outline-slate-900 sm:h-24 sm:p-6"
            >
              <input
                type="radio"
                name="database"
                checked={i === selected}
                onChange={() => setSelected(i)}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              {d.img ? (
                <span className="relative block h-full w-full">
                  <Image src={d.img} alt={d.label} fill sizes="160px" className="object-contain" unoptimized={d.img.endsWith(".svg")} />
                </span>
              ) : (
                <span className="text-center text-sm font-semibold text-slate-700 sm:text-base">{d.label}</span>
              )}
            </label>
          ))}
          <ExtLink
            href="https://github.com/authorizerdev/authorizer/issues/new?assignees=&labels=enhancement&template=feature_request.md&title="
            className="flex h-20 items-center justify-center bg-white p-3 text-center text-sm font-semibold text-blue-600 hover:bg-slate-50 sm:h-24"
          >
            Request a database
          </ExtLink>
        </div>
      </fieldset>

      <div className="rounded-b-xl border border-t-0 border-slate-200">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 py-2 pl-5 pr-3">
          <p aria-live="polite" className="text-sm text-slate-600">
            <strong className="font-semibold text-slate-900">{db.label}.</strong> Use these in place of the two SQLite
            settings in step 1.
          </p>
          <CopyButton key={db.label} text={db.flags} label={`Copy the ${db.label} settings`} />
        </div>
        <div key={db.label} className="db-flags">
          <Code className="min-h-[148px]">{db.flags}</Code>
        </div>
        <p className="flex flex-wrap gap-x-6 gap-y-1 border-t border-slate-200 px-5 py-3 text-sm">
          <a href={`${REFS.docs}/core/databases`} className={`${link} py-1`}>
            All database settings
          </a>
          <ExtLink href={DATABASE_SITES[db.label]} className={`${link} py-1`}>
            About {db.label}
          </ExtLink>
        </p>
      </div>
    </Section>
  );
}
