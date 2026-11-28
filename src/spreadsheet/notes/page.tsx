'use client';
import { SpreadsheetComponent, SheetDirective, RowsDirective, CellsDirective, CellDirective, CellStyleModel, RowDirective, SheetsDirective, ColumnsDirective, ColumnDirective, RangesDirective, RangeDirective } from '@syncfusion/ej2-react-spreadsheet';
import { notesData } from '../data';
import '../spreadsheet.css';

function Notes() {
    

    let spreadsheet: SpreadsheetComponent;
    const cellStyle: CellStyleModel = { fontWeight: 'bold', textAlign: 'center' };
    const currencyFormat: string = '$#,##0.00';
    function onCreated(): void {
        spreadsheet.hideRibbonTabs(['Home', 'Insert', 'Formulas', 'Data', 'View'], true);
        spreadsheet.numberFormat('$#,##0.00', 'F4:F12');
        spreadsheet.numberFormat('$###', 'E4:E12');
        spreadsheet.freezePanes(3, 0);
    }
    return (
        <div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <SpreadsheetComponent openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open' saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save' ref={(ssObj) => { spreadsheet = ssObj }} created={onCreated.bind(this)}>
                    <SheetsDirective>
                        <SheetDirective name='Cart'>
                            <RangesDirective>
                                <RangeDirective dataSource={notesData} startCell='B3' ></RangeDirective>
                            </RangesDirective>
                            <RowsDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='Shopping Cart' rowSpan={2} colSpan={6} style={{ fontSize: '20pt', fontWeight: 'bold', textAlign: 'center', backgroundColor: '#279377', verticalAlign: 'middle', color: '#ffffff' }} ></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective index={2}>
                                    <CellsDirective>
                                        <CellDirective value='Product ID' style={cellStyle}></CellDirective>
                                        <CellDirective style={cellStyle}></CellDirective>
                                        <CellDirective style={cellStyle}></CellDirective>
                                        <CellDirective style={cellStyle}></CellDirective>
                                        <CellDirective style={cellStyle}></CellDirective>
                                        <CellDirective style={cellStyle}
                                            notes={{ text: 'This column represents the total revenue of all products.', isVisible: true }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='101' style={{ textAlign: 'left' }}></CellDirective>
                                        <CellDirective index={1} notes={{ text: 'This product has been the most profitable this month.' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='102' style={{ textAlign: 'left' }}></CellDirective>
                                        <CellDirective index={1} notes={{ text: 'This product has had the lowest sales in terms of quantity this month.' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='103' style={{ textAlign: 'left' }}></CellDirective>
                                        <CellDirective index={1} notes={{ text: 'This product has been the least profitable this month.' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='104' style={{ textAlign: 'left' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='105' style={{ textAlign: 'left' }}></CellDirective>
                                        <CellDirective index={1} notes={{ text: 'This product has had the highest sales in terms of quantity this month.' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='106' style={{ textAlign: 'left' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='107' style={{ textAlign: 'left' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='108' style={{ textAlign: 'left' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective value='109' style={{ textAlign: 'left' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                                <RowDirective>
                                    <CellsDirective>
                                        <CellDirective index={4} value='Total Amount' style={{ border: '1px solid #A6A6A6', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }}></CellDirective>
                                        <CellDirective formula='=Sum(F4:F12)' format={currencyFormat} style={{ border: '1px solid #A6A6A6', textAlign: 'right', verticalAlign: 'middle', fontWeight: 'bold' }}></CellDirective>
                                    </CellsDirective>
                                </RowDirective>
                            </RowsDirective>
                            <ColumnsDirective>
                                <ColumnDirective width={88}></ColumnDirective>
                                <ColumnDirective width={120}></ColumnDirective>
                                <ColumnDirective width={100}></ColumnDirective>
                                <ColumnDirective width={100}></ColumnDirective>
                                <ColumnDirective width={100}></ColumnDirective>
                                <ColumnDirective width={110}></ColumnDirective>
                            </ColumnsDirective>
                        </SheetDirective>
                    </SheetsDirective>
                </SpreadsheetComponent>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates the <b>Notes</b> feature using the shopping cart scenario as an example.
                </p>
            </div>
            <div id="description">
                <p>
                    The <b>Notes</b> feature lets you add annotations to cells while reviewing a worksheet. When a cell contains a
                    note, a red indicator appears in the corner. Hover over the indicator to view the note. You can enable or disable notes
                    using the <a target="_blank"
                        href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#enablenotes"><code>enableNotes</code>
                    </a>
                    property; by default, it's enabled.
                </p>
                <p>
                    Notes can be added directly to cells using the context menu, the ribbon, or programmatically using the <a target="_blank"
                        href="https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#updatecell"><code>updateCell</code>
                    </a>
                    method. You can perform the following actions:
                </p>
                <ul>
                    <li><b>Add Note</b> - Create a new note for a cell to provide feedback or context.</li>
                    <li><b>Edit Note</b> - Update the text of an existing note to keep information accurate.</li>
                    <li><b>Delete Note</b> - Remove a note when it's no longer needed.</li>
                    <li><b>Show/Hide Note</b> - Toggle the visibility of the note on the selected cell.</li>
                    <li><b>Previous Note</b> - Navigate to the previous note in the workbook.</li>
                    <li><b>Next Note</b> - Navigate to the next note in the workbook.</li>
                    <li><b>Show All Notes</b> - Display all notes in the worksheet for a comprehensive view.</li>
                </ul>
                <p>The following keyboard shortcuts apply to the <b>Notes</b> feature:</p>
                <ul>
                    <li><kbd>Shift</kbd> + <kbd>F2</kbd> - Add a note to the current cell.</li>
                    <li><kbd>Esc</kbd> - Save and close the note only if the <code>isVisible</code> property is set to <code>false</code>.</li>
                </ul>
                <p>
                    More information about the Notes feature can be found in this <a target="_blank"
                        href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/notes">
                        documentation</a>
                    section.
                </p>
                <p>
                    Looking for the full Next.js Spreadsheet Editor overview, features, pricing, and documentation? Visit the
                    <a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">Next.js Spreadsheet Editor</a> page.
                </p>
            </div>
        </div>
    )
}
export default Notes;
