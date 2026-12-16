import {
    ShieldAlert,
    AlertTriangle,
    ShieldCheck
} from 'lucide-react';

import './RiskResult.css';

function RiskResult({ result }) {

    if (!result || Array.isArray(result)) return null;

    const riskClass =
        result.riskLevel === 'HIGH'
            ? 'high'
            : 'medium';

    return (
        <div className="risk-report">

            {/* Report Header */}

            <div className="report-header">

                <div className="report-title">

                    <ShieldAlert size={26} />

                    <h3>AI Fraud Analysis Report</h3>

                </div>

                <span className={`risk-badge ${riskClass}`}>

                    {result.riskLabel || result.riskLevel}

                </span>

            </div>


            {/* Analysis Type */}

            <p className="analysis-type">

                {result.analysisType === 'gemini-vision'
                    ? 'Screenshot Analysis'
                    : 'Text Message Analysis'}

                {' · '}

                {result.requestedLanguage}

            </p>


            {/* Scam Type */}

            <div className="scam-type-result">

                <h4>Potential Scam Type</h4>

                <p>{result.scamType}</p>

            </div>


            {/* AI Explanation */}

            <div className="ai-explanation">

                <h4>AI Explanation</h4>

                <p>{result.explanation}</p>

            </div>


            {/* Warning Signs */}

            <h4 className="report-subtitle">

                Detected Warning Signs

            </h4>

            {result.warningSigns?.length > 0 ? (

                result.warningSigns.map((warning, index) => (

                    <div className="warning-card" key={index}>

                        <AlertTriangle size={22} />

                        <p>{warning}</p>

                    </div>

                ))

            ) : (

                <p>No specific warning signs were identified.</p>

            )}


            {/* AI Recommendations */}

            <div className="recommendations">

                <h4>

                    <ShieldCheck size={22} />

                    Recommended Next Steps

                </h4>

                <ul>

                    {result.recommendations?.map(
                        (recommendation, index) => (

                            <li key={index}>

                                {recommendation}

                            </li>

                        )
                    )}

                </ul>

            </div>


            {/* Disclaimer */}

            <p className="report-note">

                AI-generated analysis identifies potential
                warning signs. It cannot confirm authenticity
                or guarantee payment safety.

            </p>

        </div>
    );

}

export default RiskResult;