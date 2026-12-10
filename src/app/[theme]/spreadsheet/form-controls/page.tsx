'use client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective } from '@syncfusion/ej2-react-spreadsheet';
import { CellEditEventArgs } from '@syncfusion/ej2-react-spreadsheet';
import { RowsDirective, RowDirective, CellsDirective, CellDirective, FormControlModel } from '@syncfusion/ej2-react-spreadsheet';
import { assetCategoryData, operatingSystemData, memoryData, priorityData } from '../data';
import '../spreadsheet.css';

/**
 * Form Controls Spreadsheet sample
 */

/**
 * Allows editing only the Requested By cell (C2); other typed edits are cancelled.
 */
function onBeforeCellSave(args: CellEditEventArgs): void {
    if (args.address !== 'Asset Request!C2') {
        args.cancel = true;
    }
}

function FormControls() {
    let spreadsheet: SpreadsheetComponent;

    function onCreated(): void {
        const spreadsheetObj: any = spreadsheet;
        spreadsheetObj.hideRibbonTabs(['Formulas', 'Data', 'Review', 'View'], true);
        spreadsheetObj.merge('B1:C1');
        spreadsheetObj.merge('E1:F1');
        spreadsheetObj.merge('E13:F13');
        spreadsheetObj.setColWidth(20, 0);
        spreadsheetObj.setColWidth(170, 1);
        spreadsheetObj.setColWidth(260, 2);
        spreadsheetObj.setColWidth(64, 3);
        spreadsheetObj.setColWidth(190, 4);
        spreadsheetObj.setColWidth(220, 5);
        spreadsheetObj.setRowHeight(48, 0);
        for (let i: number = 1; i <= 12; i++) {
            spreadsheetObj.setRowHeight(44, i);
        }
        // Highlights the entire form section.
        spreadsheetObj.cellFormat({ backgroundColor: '#f5f5f5', verticalAlign: 'middle' }, 'B2:C11');
        spreadsheetObj.cellFormat({ fontWeight: 'bold', color: '#1f4e79', textIndent: '4pt' }, 'B2:B8');
        spreadsheetObj.cellFormat({ textIndent: '4pt' }, 'C2');
        spreadsheetObj.cellFormat({
            backgroundColor: '#4b5366', color: '#ffffff', fontSize: '14pt', fontWeight: 'bold',
            textAlign: 'center', verticalAlign: 'middle'
        }, 'B1:C1');
        spreadsheetObj.cellFormat({
            backgroundColor: '#4b5366', color: '#ffffff', fontSize: '14pt', fontWeight: 'bold',
            textAlign: 'center', verticalAlign: 'middle'
        }, 'E1:F1');
        spreadsheetObj.cellFormat({ fontWeight: 'bold', textIndent: '4pt', verticalAlign: 'middle' }, 'E2:E12');
        spreadsheetObj.cellFormat({ textIndent: '4pt', verticalAlign: 'middle' }, 'F2:F12');
        spreadsheetObj.cellFormat({ fontWeight: 'bold', backgroundColor: '#eeeeee' }, 'E12:F12');
        spreadsheetObj.cellFormat({ fontStyle: 'italic', color: '#808080', textAlign: 'center', verticalAlign: 'middle' }, 'E13:F13');
        spreadsheetObj.setBorder({ border: '1px solid #a6a6a6' }, 'B1:C11', 'Outer');
        spreadsheetObj.setBorder({ border: '1px solid #e0e0e0' }, 'E1:F12', 'Outer');
        spreadsheetObj.setBorder({ border: '1px solid #e0e0e0' }, 'E1:F12', 'Horizontal');
        spreadsheetObj.setBorder({ border: '1px solid #e0e0e0' }, 'E1:F12', 'Vertical');
        // Source ranges are stored from the Y column and hidden after initialization.
        spreadsheetObj.hideColumn(24, 27);
        // Cell Link sheet formatting.
        spreadsheetObj.merge('Cell Link!A1:C1');
        spreadsheetObj.setColWidth(190, 0, 1);
        spreadsheetObj.setColWidth(120, 1, 1);
        spreadsheetObj.setColWidth(120, 2, 1);
        spreadsheetObj.setRowHeight(48, 0, 1);
        spreadsheetObj.cellFormat({
            backgroundColor: '#4b5366', color: '#ffffff', fontSize: '14pt', fontWeight: 'bold',
            textAlign: 'center', verticalAlign: 'middle'
        }, 'Cell Link!A1:C1');
        spreadsheetObj.cellFormat({ fontWeight: 'bold', backgroundColor: '#eeeeee' }, 'Cell Link!A2:C2');
        spreadsheetObj.cellFormat({ textAlign: 'left', textIndent: '4pt', verticalAlign: 'middle' }, 'Cell Link!A2:C11');
        spreadsheetObj.setBorder({ border: '1px solid #e0e0e0' }, 'Cell Link!A1:C11', 'Outer');
        spreadsheetObj.setBorder({ border: '1px solid #e0e0e0' }, 'Cell Link!A1:C11', 'Horizontal');
        spreadsheetObj.setBorder({ border: '1px solid #e0e0e0' }, 'Cell Link!A1:C11', 'Vertical');
        const formControls: FormControlModel[] = [
            { type: 'RadioButton', top: 103, left: 340, text: 'Intern', cellLink: 'Cell Link!C3', width: 120 },
            { type: 'DropDown', inputRange: 'Y2:Y5', cellLink: 'Cell Link!C4', selectedIndex: 0, top: 138, left: 198, width: 240, height: 40 },
            { type: 'DropDown', inputRange: 'Z2:Z4', cellLink: 'Cell Link!C5', selectedIndex: 0, top: 182, left: 198, width: 240, height: 40 },
            { type: 'DropDown', inputRange: 'AA2:AA5', cellLink: 'Cell Link!C6', selectedIndex: 1, top: 226, left: 198, width: 240, height: 40 },
            { type: 'DropDown', inputRange: 'AB2:AB5', cellLink: 'Cell Link!C7', selectedIndex: 1, top: 270, left: 198, width: 240, height: 40 },
            { type: 'CheckBox', top: 323, left: 198, text: 'Wireless Mouse', value: 'Checked', cellLink: 'Cell Link!C8', width: 240 },
            { type: 'CheckBox', top: 367, left: 198, text: 'Headset', value: 'Checked', cellLink: 'Cell Link!C9', width: 240 },
            { type: 'CheckBox', top: 411, left: 198, text: 'Docking Station', cellLink: 'Cell Link!C10', width: 240 },
            { type: 'CheckBox', top: 455, left: 198, text: 'External Monitor', cellLink: 'Cell Link!C11', width: 240 },
            { type: 'RadioButton', top: 103, left: 198, text: 'Permanent', value: 'Checked', cellLink: 'Cell Link!C3', width: 130 }
        ];
        spreadsheetObj.insertFormControl(formControls);
        spreadsheetObj.selectRange('B1');
    }

    return (
        <div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <SpreadsheetComponent beforeCellSave={onBeforeCellSave} openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                    saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                    ref={(ssObj) => { spreadsheet = ssObj }} created={onCreated.bind(this)}>
                    <SheetsDirective>
                        <SheetDirective name='Asset Request' showGridLines={false}>
                            <RangesDirective>
                                <RangeDirective dataSource={assetCategoryData} startCell='Y1'></RangeDirective>
                                <RangeDirective dataSource={operatingSystemData} startCell='Z1'></RangeDirective>
                                <RangeDirective dataSource={memoryData} startCell='AA1'></RangeDirective>
                                <RangeDirective dataSource={priorityData} startCell='AB1'></RangeDirective>
                            </RangesDirective>
                            <RowsDirective>
                                                <RowDirective index={0}>
                                                    <CellsDirective>
                                                        <CellDirective index={1} value='Asset Request Form'></CellDirective>
                                                        <CellDirective index={4} value='Request Summary'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={1}>
                                                    <CellsDirective>
                                                        <CellDirective index={1} value='Requested By'></CellDirective>
                                                        <CellDirective index={2} value='John Smith'></CellDirective>
                                                        <CellDirective index={4} value='Requested By'></CellDirective>
                                                        <CellDirective formula={`=C2`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={2}>
                                                    <CellsDirective>
                                                        <CellDirective index={1} value='Employment Type'></CellDirective>
                                                        <CellDirective index={4} value='Employment Type'></CellDirective>
                                                        <CellDirective formula={`=IF('Cell Link'!C3=1,"Permanent","Intern")`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={3}><CellsDirective><CellDirective index={1} value='Asset Category'></CellDirective><CellDirective index={4} value='Asset Category'></CellDirective>
                                                        <CellDirective formula={`=INDEX(Y2:Y5,'Cell Link'!C4)`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={4}><CellsDirective><CellDirective index={1} value='Operating System'></CellDirective><CellDirective index={4} value='Operating System'></CellDirective>
                                                        <CellDirective formula={`=INDEX(Z2:Z4,'Cell Link'!C5)`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={5}><CellsDirective><CellDirective index={1} value='Memory'></CellDirective><CellDirective index={4} value='Memory'></CellDirective>
                                                        <CellDirective formula={`=INDEX(AA2:AA5,'Cell Link'!C6)`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={6}><CellsDirective><CellDirective index={1} value='Priority'></CellDirective><CellDirective index={4} value='Priority'></CellDirective>
                                                        <CellDirective formula={`=INDEX(AB2:AB5,'Cell Link'!C7)`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={7}><CellsDirective><CellDirective index={1} value='Accessories'></CellDirective><CellDirective index={4} value='Wireless Mouse'></CellDirective>
                                                        <CellDirective formula={`=IF('Cell Link'!C8,"Yes","No")`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={8}><CellsDirective><CellDirective index={4} value='Headset'></CellDirective>
                                                        <CellDirective formula={`=IF('Cell Link'!C9,"Yes","No")`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={9}>
                                                    <CellsDirective>
                                                        <CellDirective index={4} value='Docking Station'></CellDirective>
                                                        <CellDirective formula={`=IF('Cell Link'!C10,"Yes","No")`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={10}>
                                                    <CellsDirective>
                                                        <CellDirective index={4} value='External Monitor'></CellDirective>
                                                        <CellDirective formula={`=IF('Cell Link'!C11,"Yes","No")`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={11}>
                                                    <CellsDirective>
                                                        <CellDirective index={4} value='Total Accessories'></CellDirective>
                                                        <CellDirective formula={`=IF('Cell Link'!C8,1,0)+IF('Cell Link'!C9,1,0)+IF('Cell Link'!C10,1,0)+IF('Cell Link'!C11,1,0)`}></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={12}>
                                                    <CellsDirective>
                                                        <CellDirective index={4} value='Preview only - the request is not submitted'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                            </RowsDirective>
                        </SheetDirective>
                        <SheetDirective name='Cell Link' showGridLines={false}>
                            <RowsDirective>
                                                <RowDirective index={0}>
                                                    <CellsDirective>
                                                        <CellDirective value='Cell Link'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={1}>
                                                    <CellsDirective>
                                                        <CellDirective value='Form Control'></CellDirective>
                                                        <CellDirective value='Linked Cell'></CellDirective>
                                                        <CellDirective value='Value'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={2}>
                                                    <CellsDirective>
                                                        <CellDirective value='Employment Type'></CellDirective>
                                                        <CellDirective value='C3'></CellDirective>
                                                        <CellDirective value='1'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={3}>
                                                    <CellsDirective>
                                                        <CellDirective value='Asset Category'></CellDirective>
                                                        <CellDirective value='C4'></CellDirective>
                                                        <CellDirective value='1'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={4}>
                                                    <CellsDirective>
                                                        <CellDirective value='Operating System'></CellDirective>
                                                        <CellDirective value='C5'></CellDirective>
                                                        <CellDirective value='1'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={5}>
                                                    <CellsDirective>
                                                        <CellDirective value='Memory'></CellDirective>
                                                        <CellDirective value='C6'></CellDirective>
                                                        <CellDirective value='2'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={6}>
                                                    <CellsDirective>
                                                        <CellDirective value='Priority'></CellDirective>
                                                        <CellDirective value='C7'></CellDirective>
                                                        <CellDirective value='2'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={7}>
                                                    <CellsDirective>
                                                        <CellDirective value='Wireless Mouse'></CellDirective>
                                                        <CellDirective value='C8'></CellDirective>
                                                        <CellDirective value='TRUE'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={8}>
                                                    <CellsDirective>
                                                        <CellDirective value='Headset'></CellDirective>
                                                        <CellDirective value='C9'></CellDirective>
                                                        <CellDirective value='TRUE'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={9}>
                                                    <CellsDirective>
                                                        <CellDirective value='Docking Station'></CellDirective>
                                                        <CellDirective value='C10'></CellDirective>
                                                        <CellDirective value='FALSE'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                                                <RowDirective index={10}>
                                                    <CellsDirective>
                                                        <CellDirective value='External Monitor'></CellDirective>
                                                        <CellDirective value='C11'></CellDirective>
                                                        <CellDirective value='FALSE'></CellDirective>
                                                    </CellsDirective>
                                                </RowDirective>
                            </RowsDirective>
                        </SheetDirective>
                    </SheetsDirective>
                </SpreadsheetComponent>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates the <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/overview">Spreadsheet</a> form controls feature by
                    building an asset request form with radio buttons, dropdowns and checkboxes that are linked to worksheet cells.
                </p>
            </div>
            <div id="description">
                <div>
                    <p>
                        Form controls allow users to collect and manage input directly within a worksheet. They can be enabled or disabled using the <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#allowformcontrol">allowFormControl</a> property.
                    </p>
                    <p>
                        In this sample, form controls are inserted using the <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#insertformcontrol">insertFormControl</a> method during the created event. Each control is linked to a worksheet cell through the cellLink property, enabling selections and values to be used in formulas and worksheet calculations. Dropdown options are populated from source ranges stored in hidden columns.
                    </p>
                    <p>
                        The Request Summary section is created using worksheet cells and formulas that reference linked cells. As users interact with the form controls, calculated values are updated automatically to provide a dynamic and interactive spreadsheet experience.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>
                            <strong>Radio button</strong> - Select a single option from a group and store its corresponding value in a linked cell.
                        </li>
                        <li>
                            <strong>Dropdown list</strong> - Choose an item from a source range and use the selected value in worksheet calculations.
                        </li>
                        <li>
                            <strong>Checkbox</strong> - Toggle options on or off and store TRUE or FALSE values in linked cells.
                        </li>
                        <li>
                            <strong>Cell linking</strong> - Connect form controls to worksheet cells for use in formulas, calculations, and reporting.
                        </li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li>
                            <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/form-controls">Form Controls</a>
                        </li>
                        <li>
                            <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/form-controls#supported-form-controls">Supported Form Controls</a>
                        </li>
                        <li>
                            <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/form-controls#inserting-form-controls">Inserting Form Controls</a>
                        </li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/formcontrolmodel">Form Control API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">Next.js Spreadsheet Editor Overview</a></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default FormControls;
