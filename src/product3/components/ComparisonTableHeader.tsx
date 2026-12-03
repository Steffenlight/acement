import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ComparisonCriteriaHeader from './ComparisonCriteriaHeader.tsx'
import ComparisonHeader from './ComparisonHeader.tsx'


/* Three columns instead of the captured five: LIGHT against GLP-1 drugs and
 * the herbal supplement shelf, which is the comparison someone looking at an
 * oral GLP-1 is actually making. The captured table set Urolithin A against
 * NAD+, CoQ10, creatine and spermidine — a molecule we do not sell, against
 * categories nobody is weighing us up against. */
function ComparisonTableHeader() {
    return <tr className={"css-8qlua0"}>
    	<ComparisonCriteriaHeader />
    	
                <ComparisonHeader
                    headerClassName="css-1xlvs78"
                    isBrand={true}
                />
            
    	
                <ComparisonHeader
                    headerClassName="css-d25f0m"
                    label="GLP-1 drugs"
                />
            
    	
                <ComparisonHeader
                    headerClassName="css-d25f0m"
                    label="Herbal supplements"
                />
            
    </tr>
}


export default ComparisonTableHeader
