import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Rating from './Rating.tsx'
import RatingFilter from './RatingFilter.tsx'


// Component

        function RatingFilterList({ active = null, onSelect }: { active?: number | null; onSelect?: (rating: number | null) => void }) {
            return (
                <ul role={"list"} className={"css-11v8hgh"}>
                    <RatingFilterItem dataId="0" active={active} onSelect={onSelect} />
                    <RatingFilterItem dataId="1" active={active} onSelect={onSelect} />
                    <RatingFilterItem dataId="2" active={active} onSelect={onSelect} />
                    <RatingFilterItem dataId="3" active={active} onSelect={onSelect} />
                    <RatingFilterItem dataId="4" active={active} onSelect={onSelect} />
                </ul>
            )
        }
    

// Subcomponents

        function RatingFilterItem({ dataId, active, onSelect }: { dataId: string; active?: number | null; onSelect?: (rating: number | null) => void }) {
            return (
                <li className={"css-0"}>
                    <RatingFilter dataId={dataId} active={active} onSelect={onSelect} />
                </li>
            )
        }
    

export default RatingFilterList
