import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Circle_checkmark from './icons/Circle_checkmark.tsx'
import Solid_black_circle from './icons/Solid_black_circle.tsx'
import BenefitHeader from './BenefitHeader.tsx'


/* Five rows, LIGHT against GLP-1 drugs and herbal supplements.
 *
 * Phrasing follows the Metabolism Ignite reference, which is plainer than
 * what was here: "Boosts your own GLP-1" rather than "supports", benefits
 * rather than specifications. Three of its six rows are deliberately not
 * copied. "100% Safe", "No Negative Side Effects" and "Safe And Effective For
 * Long Term Use" are absolute safety claims about a supplement; they cannot
 * be substantiated, and unqualified safety claims are the specific thing the
 * FTC acts on in this category. The rows below are all either observable or
 * already claimed elsewhere on this page.
 *
 * "No muscle loss" is the one row that is a genuine differentiator against
 * the drugs rather than a category difference: lean mass loss on GLP-1
 * receptor agonists is well documented. It needs the 8-week study behind the
 * buy-column bullet to stand, and it is an absolute as written, so it is the
 * row most likely to need qualifying before launch.
 *
 * Language is kept as short as the reference's — a row that needs a sentence
 * is not a row. The status union is widened from the captured
 * check/circle/Partial/Limited to any string, so a cell can say "Bypasses it"
 * the way the Mars Men table does, where a tick or a cross would lose the
 * point.
 *
 * The drugs take the tick on clinical backing, and the herbal column takes
 * three of five. A table where one column wins every row reads as marketing;
 * one that concedes reads as a comparison. The herbal ticks are what keeps
 * this one honest now that the clinical-doses row is gone: herbs really do
 * come without an injection, a synthetic hormone or muscle loss, because
 * they do very little.
 *
 * Row one is the load-bearing distinction. "Bypasses it", not "replaces it":
 * a GLP-1 receptor agonist binds the receptor directly, so it works around
 * your own GLP-1 rather than standing in for it. Nothing is suppressed — the
 * body keeps producing GLP-1 normally — so the TRT table's "shuts it down"
 * logic does not transfer, and saying it did would have been wrong. */

        type Status = "check" | "circle" | string;

        type BenefitRowData = {
            label: string;
            firstCellClassName: string;
            statuses: Status[];
        };

// Component

        function BenefitRow({ dataId }: { dataId: string }) {
            const data: BenefitRowData = getBenefitRowData(dataId);

            return (
                <tr className={"css-ccjfjv"}>
                    <BenefitHeader label={data.label} />
                    {data.statuses.map((status, index) => (
                        <BenefitStatusCell
                            key={index}
                            className={index === 0 ? data.firstCellClassName : "css-d25f0m"}
                            status={status}
                        />
                    ))}
                </tr>
            );
        }


// Subcomponents

        function BenefitStatusCell({
            className,
            status
        }: {
            className: string;
            status: Status;
        }) {
            return (
                <td className={className}>
                    {status === "check" ? (
                        <Circle_checkmark />
                    ) : status === "circle" ? (
                        <Solid_black_circle />
                    ) : (
                        <span className={"chakra-text css-1e370u8"}>
                            <span className={"css-13o7eu2"}>
                                {status}
                            </span>
                        </span>
                    )}
                </td>
            );
        }


        function getBenefitRowData(id: string): BenefitRowData {
            const data: Record<string, BenefitRowData> = {
                "0": {
                    label: "Boosts your own GLP-1",
                    firstCellClassName: "css-1xlvs78",
                    statuses: ["check", "Bypasses it", "circle"],
                },
                "1": {
                    label: "No muscle loss",
                    firstCellClassName: "css-1xlvs78",
                    statuses: ["check", "circle", "check"],
                },
                "2": {
                    label: "No injection",
                    firstCellClassName: "css-1xlvs78",
                    statuses: ["check", "circle", "check"],
                },
                "3": {
                    // Semaglutide and tirzepatide are synthetic analogues of
                    // human GLP-1, so the drugs take the circle here. LIGHT
                    // takes the tick on the strength of row one: it raises
                    // your own GLP-1 rather than supplying a made one.
                    label: "No synthetic hormone",
                    firstCellClassName: "css-1xlvs78",
                    statuses: ["check", "circle", "check"],
                },
                "4": {
                    label: "Clinically backed",
                    firstCellClassName: "css-1xlvs78",
                    statuses: ["check", "check", "circle"],
                },
            };

            return data[String(id)] ?? data["0"];
        }


export default BenefitRow
