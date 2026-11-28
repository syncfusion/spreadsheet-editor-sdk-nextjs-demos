'use client';
import * as React from 'react';
import { SheetModel, Spreadsheet, SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';
import { AIAssist, AIAssistSettingsModel, PromptRequestEventArgs } from '@syncfusion/ej2-react-spreadsheet';
import { grossPay } from '../data'
import '../spreadsheet.css';

// Inject the AI Assist module into the Spreadsheet component for enabling AI features.
Spreadsheet.Inject(AIAssist);

function SmartSpreadsheet() {
    const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);
    /* custom code start */
    const [visitorId, setVisitorId] = React.useState<string | null>(null);
    React.useEffect(() => {
        const generateId = async () => {
            const id = await fingerPrint();
            setVisitorId(id);
        };
        generateId();
    }, []);
    /* custom code end */
    const sheet: SheetModel[] = [
        {
            ranges: [{
                dataSource: grossPay,
                startCell: 'A3'
            },
            ],
            name: 'Gross Pay',
            rows: [{
                cells: [{
                    value: 'Gross Pay Calculation',
                    style: {
                        fontSize: '20pt', fontWeight: 'bold', textAlign: 'center', backgroundColor: '#B3FFB3',
                        verticalAlign: 'middle'
                    }
                }]
            },
            {
                index: 13,
                cells: [{
                    index: 7, value: 'Total Gross',
                    style: { border: '1px solid #A6A6A6', textAlign: 'center', verticalAlign: 'middle', fontWeight: 'bold' }
                },
                {
                    index: 8, formula: '=Sum(I4:I13)', format: '$#,##0.00',
                    style: { border: '1px solid #A6A6A6', textAlign: 'center', verticalAlign: 'middle', fontWeight: 'bold' }
                }]
            }
            ],
            columns: [
                { width: 88, }, { width: 120 }, { width: 106 }, { width: 98 }, { width: 110 },
                { width: 110 }, { width: 110 }, { width: 98 }, { width: 130 }
            ]
        }];

    let requestUrl: string = 'Enter your AI SERVICE URL' + '/api/AIAssist/Chat';
    /* custom code start */
    requestUrl = 'https://document.syncfusion.com/web-services/ej2-documents-ai-service/api/AIAssist/Chat';
    /* custom code end */
    const aiAssistSettings: AIAssistSettingsModel = {
        requestUrl: requestUrl,
        placeholder: 'Ask the AI about this sheet.',
        promptSuggestions: [
            'Analyze this dataset and summarize',
            'Highlight important values in this sheet',
            'Format this sheet for better readability'
        ]
    };

    function onCreate(): void {
        const spreadsheet = spreadsheetRef.current;
        if (!spreadsheet) {
            return;
        }
        spreadsheet.merge('A1:I2');
        spreadsheet.setBorder({ border: '1px solid #A6A6A6' }, 'A1:I13');
        spreadsheet.cellFormat({ textAlign: 'center', verticalAlign: 'middle' }, 'A3:I13');
        spreadsheet.cellFormat({ backgroundColor: '#B3FFB3', fontWeight: 'bold' }, 'A3:I3');
        spreadsheet.numberFormat('$#,##0.00', 'H4:I13');
        spreadsheet.wrap('H3:I3');
        spreadsheet.addDataValidation({ type: 'Time', operator: 'LessThan', value1: '9:00:00 AM', ignoreBlank: false }, 'E4:E13');
        spreadsheet.addDataValidation({ type: 'Time', operator: 'LessThan', value1: '6:00:00 PM', ignoreBlank: false }, 'F4:F13');
        spreadsheet.addDataValidation({ type: 'WholeNumber', operator: 'LessThan', value1: '10', ignoreBlank: false }, 'G4:G13');
        spreadsheet.addDataValidation({ type: 'WholeNumber', operator: 'LessThan', value1: '250', ignoreBlank: false }, 'H4:H13');
        spreadsheet.addDataValidation({ type: 'WholeNumber', operator: 'LessThan', value1: '300', ignoreBlank: false }, 'I4:I13');
    }

    /* custom code start */
    async function fingerPrint(): Promise<string | null> {
        try {
            const canvas: HTMLCanvasElement = document.createElement('canvas');
            canvas.width = 600;
            canvas.height = 300;
            canvas.style.display = 'none';
            document.body.appendChild(canvas);
            const ctx: CanvasRenderingContext2D | null= canvas.getContext('2d');
            if (!ctx) {
                throw new Error('Canvas context not available');
            }
            const size: number = 24;
            const diamondSize: number = 28;
            const gap: number = 4;
            const startX: number = 30;
            const startY: number = 30;
            const blue: string = '#1A3276';
            const orange: string = '#F28C00';
            const colorMap: string[][] = [
                ['blue', 'blue', 'diamond'],
                ['blue', 'orange', 'blue'],
                ['blue', 'blue', 'blue']
            ];
            const drawSquare: (x: number, y: number, color: string) => void = (x: number, y: number, color: string): void => {
                ctx.fillStyle = color;
                ctx.fillRect(x, y, size, size);
            };
            const drawDiamond: (centerX: number, centerY: number, size: number, color: string) => void =
                (centerX: number, centerY: number, size: number, color: string): void => {
                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.moveTo(centerX, centerY - size / 2);
                    ctx.lineTo(centerX + size / 2, centerY);
                    ctx.lineTo(centerX, centerY + size / 2);
                    ctx.lineTo(centerX - size / 2, centerY);
                    ctx.closePath();
                    ctx.fill();
                };
            for (let row: number = 0; row < 3; row++) {
                for (let col: number = 0; col < 3; col++) {
                    const type: string = colorMap[row as number][col as number];
                    const x: number = startX + col * (size + gap);
                    const y: number = startY + row * (size + gap);
                    if (type === 'blue') {
                        drawSquare(x, y, blue);
                    } else if (type === 'orange') {
                        drawSquare(x, y, orange);
                    } else if (type === 'diamond') {
                        drawDiamond(x + size / 2, y + size / 2, diamondSize, orange);
                    }
                }
            }
            ctx.font = '20px Arial';
            ctx.fillStyle = blue;
            ctx.textBaseline = 'middle';
            ctx.fillText('Syncfusion', startX + 3 * (size + gap) + 20, startY + size + gap);
            ctx.globalCompositeOperation = 'multiply';
            ctx.fillStyle = 'rgb(255,0,255)';
            ctx.beginPath(); ctx.arc(50, 200, 50, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgb(0,255,255)';
            ctx.beginPath(); ctx.arc(100, 200, 50, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgb(255,255,0)';
            ctx.beginPath(); ctx.arc(75, 250, 50, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgb(255,0,255)';
            ctx.beginPath();
            ctx.arc(200, 200, 75, 0, Math.PI * 2, true);
            ctx.arc(200, 200, 25, 0, Math.PI * 2, true);
            ctx.fill('evenodd');
            const sha256: (str: string) => Promise<string> = async (str: string): Promise<string> => {
                const encoder: TextEncoder = new TextEncoder();
                const data: any = encoder.encode(str);
                const hashBuffer: ArrayBuffer = await crypto.subtle.digest('SHA-256', data);
                const hashArray: number[] = Array.from(new Uint8Array(hashBuffer));
                return hashArray.map((b: number) => ('0' + b.toString(16)).slice(-2)).join('');
            };
            const visitorID: string = await sha256(canvas.toDataURL());
            document.body.removeChild(canvas);
            return visitorID;
        } catch (error) {
            return null;
        }
    }
    /* custom code end */
    function onPromptRequestHandler(args: PromptRequestEventArgs): void {
        // You can handle custom logic, such as adding headers or modifying request data, here.
        /* custom code start */
        if (args.requestData) {
            if (visitorId) {
                (args.requestData as any).body.visitorId = visitorId;
            }
        }
        /* custom code end */
    }


    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div id='spreadsheet-maincontent'>
                    <SpreadsheetComponent
                        id='spreadsheet'
                        ref={spreadsheetRef}
                        sheets={sheet}
                        height='708px'
                        openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                        saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                        created={onCreate}
                        enableAIAssist={true}
                        aiAssistSettings={aiAssistSettings}
                        promptRequest={onPromptRequestHandler}
                    >
                    </SpreadsheetComponent>
                </div>
            </div>

            <div id="action-description">
                <p>This demo showcases the AI Assist integration in Spreadsheet React sample, enabling users to interact
                    with their data more efficiently. Users can perform a wide range of spreadsheet operations — such as formatting
                    data, generating insights, creating charts, sorting &amp; filtering, and summarizing using simple prompts.</p>
            </div>
            <div id="description">
                <p>This sample demonstrates the <strong>Built-in AI Assist</strong> functionality in the Spreadsheet component,
                    enabling users to perform a wide range of spreadsheet tasks seamlessly.</p>
                <p>
                    The AI Assist capability includes chat-based interaction with prompt suggestions and support for a resizable
                    layout. All actions triggered through AI are executed directly in the spreadsheet with undo/redo support,
                    providing a seamless and intuitive user experience.
                </p>
                <p><strong>How AI Assist Works</strong></p>
                <ul>
                    <li>When a user submits a prompt in the AI Assist panel, the request is sent to the AI service, where the
                        prompt is processed to interpret the user's intent and determine the required operation.</li>
                    <li>Based on the interpreted actions, the system sends the action-specific data along with the current
                        spreadsheet context to the AI service to generate relevant, executable commands.</li>
                    <li>The AI service processes this information and returns structured commands, which are then executed
                        directly in the spreadsheet.</li>
                    <li>Changes are immediately reflected in the Spreadsheet UI, and a confirmation is displayed in the AI
                        Assist panel.</li>
                </ul>
                <p><strong>Key Capabilities:</strong></p>
                <ul>
                    <li><strong>Data Analysis:</strong> Generate insights including summaries, KPIs, top records, and visual suggestions.</li>
                    <li><strong>Data Operations:</strong> Edit cell values, apply AutoFill and manage content.</li>
                    <li><strong>Rules &amp; Validation:</strong> Apply conditional formatting and data validation rules.</li>
                    <li><strong>Formatting:</strong> Apply styles such as bold, italic, font color, background color, number formats, and wrap text.</li>
                    <li><strong>Structure Management:</strong> Insert/delete rows and columns, merge cells, and freeze panes.</li>
                    <li><strong>Clipboard Actions:</strong> Perform cut, copy, and paste operations through AI commands.</li>
                    <li><strong>Navigation:</strong> Perform sorting, filtering, and find &amp; replace operations.</li>
                    <li><strong>Visualization:</strong> Insert charts with multiple types, themes, titles, and sizing options.</li>
                </ul>
                <p>
                    AI Assist can be enabled by injecting the <strong>AIAssist</strong> module into the Spreadsheet using the{' '}
                    <strong>Inject</strong> method and setting the{' '}
                    <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#enableaiassist">
                        enableAIAssist
                    </a>{' '}
                    property to <strong>true</strong>.
                </p>
                <p>
                    Configure AI Assist behaviors using the{' '}
                    <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#aiassistsettings">
                        aiAssistSettings
                    </a>{' '}
                    property:
                </p>
                <ul>
                    <li><strong>requestUrl</strong> - Endpoint for your AI service.</li>
                    <li><strong>placeholder</strong> - Placeholder text for the input area.</li>
                    <li><strong>promptSuggestions</strong> - Predefined prompts to guide user interaction.</li>
                </ul>
                <p>
                    More information about the AI Assist feature can be found in this{' '}
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/ai-assist">
                        documentation
                    </a>{' '}
                    section.
                </p>
                <p>
                    Looking for the full Next.js Spreadsheet Editor overview, features, pricing, and documentation? Visit the
                    <a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">Next.js Spreadsheet Editor</a> page.
                </p>
            </div>
        </div>
    );
}

export default SmartSpreadsheet;
