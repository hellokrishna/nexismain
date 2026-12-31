"use client";

import { useState } from "react";
import { resources } from "@/content/resources";

const paths = ["/", "/gym-owners", "/gym-management-software-nepal", "/gym-software-price-nepal", "/gym-billing-software", ...resources.map(r => r.href)];
const origin = "https://software.nexisfitness.com";
const consoleUrl = "https://search.google.com/search-console/performance/search-analytics?resource_id=" + encodeURIComponent(origin + "/");

function parsePages(text: string) {
  const [head,...rows] = text.trim().split(/\r?\n/);
  const split = (line: string) => line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(s => s.trim().replace(/^"|"$/g,""));
  const headers = split(head).map(s => s.toLowerCase());
  const columns = ["clicks","impressions","ctr","position"].map(k => headers.indexOf(k));
  if (columns.includes(-1)) throw Error();
  const result = new Map<string,string[]>();
  for (const row of rows) {
    const cells = split(row);
    if (!cells[0]?.startsWith(origin + "/")) continue;
    const path = cells[0].slice(origin.length).replace(/\/$/,"") || "/";
    const values = columns.map(index => cells[index]);
    if (values.some(v => !v)) throw Error();
    result.set(path, values);
  }
  if (!result.size) throw Error();
  return result;
}

export default function SearchDesk() {
  const [metrics,setMetrics] = useState(new Map<string,string[]>());
  const [message,setMessage] = useState("No report loaded.");
  return (
    <section className="mt-10">
      <h1 className="font-display text-3xl font-bold">Google search performance</h1>
      <p className="my-5 max-w-2xl leading-7 text-muted">Open the <a className="text-lime underline" href={consoleUrl} target="_blank" rel="noreferrer">Search Console performance report</a>, choose a date range and export as CSV. Extract the ZIP and select Pages.csv from an English export. The report stays in this tab until you reload.</p>
      <label className="block font-semibold">Load Pages.csv
        <input className="mt-2 block w-full text-sm file:mr-4 file:rounded-full file:bg-lime file:px-5 file:py-3 file:text-background" type="file" accept=".csv,text/csv" onChange={async event => {
          const file = event.target.files?.[0];
          if (!file) return;
          try {
            const data = parsePages(await file.text());
            setMetrics(data);
            setMessage(file.name + " · " + paths.filter(p => data.has(p)).length + " of " + paths.length + " tracked pages matched.");
          } catch {
            setMetrics(new Map());
            setMessage("Check the file. Select an English Pages.csv export for software.nexisfitness.com with page data.");
          }
        }}/>
      </label>
      <p role="status" className="my-5 text-sm text-muted">{message}</p>
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm tabular-nums">
          <thead><tr>{["Page","Clicks","Impressions","CTR","Avg. position"].map(label => <th className="py-3 pr-5" key={label}>{label}</th>)}</tr></thead>
          <tbody>{paths.map(path => <tr className="border-t border-line" key={path}>
            <th className="py-4 pr-6 font-normal"><a className="text-lime hover:underline" href={origin + path}>{path}</a></th>
            {(metrics.get(path) ?? ["—","—","—","—"]).map((v,i) => <td key={i} className="pr-5">{v}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-6 text-sm text-muted">A dash means the report has no matching row. Average position reflects the selected date range and queries. It does not measure AI recommendations.</p>
    </section>
  );
}
