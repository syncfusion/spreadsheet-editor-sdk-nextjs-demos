'use client';
import { SheetsDirective, SheetDirective, ColumnsDirective, RangesDirective, RangeDirective } from '@syncfusion/ej2-react-spreadsheet';
import { RowsDirective, RowDirective, CellsDirective, CellDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { SpreadsheetComponent, CellStyleModel } from '@syncfusion/ej2-react-spreadsheet';
import { defaultData } from '../data';
import '../spreadsheet.css';

/**
 * Default Spreadsheet sample
 */

function Default() {
    
    let spreadsheet: SpreadsheetComponent;
    const boldRight: CellStyleModel = { fontWeight: 'bold', textAlign: 'right' };
    const bold: CellStyleModel = { fontWeight: 'bold' };

    const onCreated = (): void => {
        // Apply styles to the specified range in the active sheet.
        spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'A1:F1');
        // Apply format to the specified range in the active sheet.
        spreadsheet.numberFormat('$#,##0.00', 'F2:F31');
        // The default format code for the date format is 'm/d/yyyy'.
        spreadsheet.numberFormat('m/d/yyyy', 'E2:E30');
    };

    return (
        <div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <SpreadsheetComponent
                    ref={(ssObj) => { spreadsheet = ssObj }} created={onCreated.bind(this)} >
                    <SheetsDirective>
                        <SheetDirective name="Car Sales Report">
                            <RangesDirective>
                                <RangeDirective dataSource={defaultData}></RangeDirective>
                            </RangesDirective>
                            <RowsDirective>
                                <RowDirective index={30}>
                                    <CellsDirective>
                                        <CellDirective index={4} value="Total Amount:" style={boldRight}></CellDirective>
                                        <CellDirective formula="=SUM(F2:F30)" style={bold}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                            </RowsDirective>
                            <ColumnsDirective>
                                <ColumnDirective width={180}></ColumnDirective>
                                <ColumnDirective width={130}></ColumnDirective>
                                <ColumnDirective width={130}></ColumnDirective>
                                <ColumnDirective width={180}></ColumnDirective>
                                <ColumnDirective width={130}></ColumnDirective>
                                <ColumnDirective width={120}></ColumnDirective>
                            </ColumnsDirective>
                        </SheetDirective>
                    </SheetsDirective>
                </SpreadsheetComponent>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates the <code>Spreadsheet</code> component and its features such as editing, formulas,
                    formatting, client-side importing and exporting.
                </p>
            </div>
            <div id="description">
                <p>
                    The <code>Spreadsheet</code> component is used to organize and analyze data in tabular format.
                    It has a built-in calculation library that supports most commonly used formulas. Excel workbook files can be
                    imported and exported using the built-in client-side import and export functionality.
                </p>
                <p>
                    <strong>Note:</strong> This sample uses the Spreadsheet's built-in client-side import and export functionality
                    to open and save Excel files directly in the browser without requiring <code>openUrl</code> or <code>saveUrl</code> endpoints.
                    For scenarios that require server-side file processing, the <code>openUrl</code> and <code>saveUrl</code> properties can be configured.
                </p>
                <p>
                    Data binding can be achieved by setting an array of JavaScript objects or an instance of Data Manager to the
                    <code>dataSource</code> property under the <code>ranges</code> of sheet. The <code>cellFormat</code> and
                    <code>numberFormat</code>
                    methods are used to apply format to a range of cells in the <code>created</code> event.
                </p>
                <p>
                    More information about the Spreadsheet component can be found in this
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/getting-started"> documentation</a> section.
                </p>
                <p>
                    Looking for the full Next.js Spreadsheet Editor overview, features, pricing, and documentation? Visit the
                    <a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">Next.js Spreadsheet Editor</a> page.
                </p>
            </div>
        </div>
    )
}
export default Default;