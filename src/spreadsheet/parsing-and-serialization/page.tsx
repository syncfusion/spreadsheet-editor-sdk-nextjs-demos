'use client';
import { useRef } from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RowsDirective, RowDirective, ColumnsDirective, ColumnDirective, CellsDirective, CellDirective, RangesDirective, RangeDirective, BeforeOpenEventArgs, BeforeSaveEventArgs } from '@syncfusion/ej2-react-spreadsheet';
import { MultiSelectComponent, CheckBoxSelection } from '@syncfusion/ej2-react-dropdowns';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { UploaderComponent } from '@syncfusion/ej2-react-inputs';
import { defaultData } from '../data';
import '../spreadsheet.css';
MultiSelectComponent.Inject(CheckBoxSelection);

function ParsingAndSerialization() {
    const spreadsheet = useRef<SpreadsheetComponent>(null);
    let openMultiselect: MultiSelectComponent;
    let saveMultiSelect: MultiSelectComponent;
    let files: any;

    const parseOptions = ['Ignore Styles', 'Ignore Charts', 'Ignore Images', 'Ignore Formats',
        'Ignore Formulas', 'Ignore Validations', 'Ignore Merged Cells', 'Ignore Conditional Formats'];
    const saveOptions = ['Only Values', 'Ignore Styles', 'Ignore Charts', 'Ignore Images',
        'Ignore Formats', 'Ignore Notes', 'Ignore Wraps', 'Ignore Formulas',
        'Ignore Validations', 'Ignore Freeze Panes', 'Ignore Conditional Formats'];

    function onCreated(): void {
        if (spreadsheet.current) {
            spreadsheet.current.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'A1:F1');
            spreadsheet.current.numberFormat('$#,##0.00', 'F2:F31');
            spreadsheet.current.numberFormat('m/d/yyyy', 'E2:E30');
        }
    }

    function beforeOpen(args: BeforeOpenEventArgs): void {
        args.parseOptions = getSelectedOptions(true);
    }

    function beforeSave(args: BeforeSaveEventArgs): void {
        args.jsonConfig = getSelectedOptions();
    }

    function getSelectedOptions(isOpen?: boolean): { [key: string]: boolean } {
        const optionMap: { [key: string]: string } = {
            "Only Values": "onlyValues", "Ignore Styles": "ignoreStyle",
            "Ignore Charts": "ignoreChart", "Ignore Images": "ignoreImage",
            "Ignore Formats": "ignoreFormat", "Ignore Notes": "ignoreNote",
            "Ignore Wraps": "ignoreWrap", "Ignore Formulas": "ignoreFormula",
            "Ignore Validations": "ignoreValidation", "Ignore Merged Cells": "ignoreMergedCell",
            "Ignore Freeze Panes": "ignoreFreezePane", "Ignore Conditional Formats": "ignoreConditionalFormat"
        };
        const parseOptionsObj: { [key: string]: boolean } = {};
        const selectedValues: string[] = isOpen ? 
            (openMultiselect.value as string[] || []) : 
            (saveMultiSelect.value as string[] || []);
        
        if (selectedValues && selectedValues.length > 0) {
            selectedValues.forEach((value: string) => {
                if (optionMap[value]) {
                    parseOptionsObj[optionMap[value]] = true;
                }
            });
        }
        return parseOptionsObj;
    }

    function onUploadSuccess(args: any): void {
        if (args.operation === 'upload') {
            files = args.file.rawFile;
        }
    }

    function onOpenClick(): void {
        if (spreadsheet.current && files) {
            spreadsheet.current.open({ file: files });
        }
    }

    function onSaveClick(): void {
        if (spreadsheet.current) {
            spreadsheet.current.save({ fileName: 'Sample', saveType: 'Xlsx' });
        }
    }

    return (
        <div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <div className="col-lg-8 control-section">
                    <SpreadsheetComponent 
                        ref={spreadsheet}
                        openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                        saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'
                        beforeOpen={beforeOpen}
                        beforeSave={beforeSave}
                        created={onCreated}
                    >
                        <SheetsDirective>
                            <SheetDirective name='Car Sales Report'>
                                <RangesDirective>
                                    <RangeDirective dataSource={defaultData}></RangeDirective>
                                </RangesDirective>
                                <RowsDirective>
                                    <RowDirective index={30}>
                                        <CellsDirective>
                                            <CellDirective index={4} value='Total Amount:' style={{ fontWeight: 'bold', textAlign: 'right' }}></CellDirective>
                                            <CellDirective formula='=SUM(F2:F30)' style={{ fontWeight: 'bold' }}></CellDirective>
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
                <div className="col-lg-4 property-section">
                    <div className="property">
                        <UploaderComponent
                            asyncSettings={{
                                saveUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Save',
                                removeUrl: 'https://services.syncfusion.com/react/production/api/FileUploader/Remove'
                            }}
                            allowedExtensions='.xls, .xlsx, .csv, .xlsm, .xlsb'
                            showFileList={true}
                            buttons={{ browse: 'Choose file' }}
                            multiple={false}
                            success={onUploadSuccess}
                        />
                        <MultiSelectComponent
                            ref={(multiSelectObj: MultiSelectComponent) => { openMultiselect = multiSelectObj; }}
                            dataSource={parseOptions}
                            placeholder="Select parse options"
                            mode='CheckBox'
                            showDropDownIcon={true}
                            popupWidth='240px'
                            style={{ width: '100%' }}
                        />
                        <ButtonComponent 
                            isPrimary={true} 
                            content='Open'
                            onClick={onOpenClick}
                            style={{ alignSelf: 'flex-end', marginTop: '5px', width: '100px' }}
                        />
                    </div>
                    <div className="property">
                        <MultiSelectComponent
                            ref={(multiSelectObj: MultiSelectComponent) => { saveMultiSelect = multiSelectObj; }}
                            dataSource={saveOptions}
                            placeholder="Select serialization options"
                            mode='CheckBox'
                            showDropDownIcon={true}
                            popupWidth='240px'
                            style={{ width: '100%' }}
                        />
                        <ButtonComponent 
                            isPrimary={true} 
                            content='Save'
                            onClick={onSaveClick}
                            style={{ alignSelf: 'flex-end', marginTop: '5px', width: '100px' }}
                        />
                    </div>
                </div>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates how to import and export Excel files by selectively skipping specific
                    properties to optimize performance in the <code>Spreadsheet</code> component.
                </p>
            </div>
            <div id="description">
                <p>
                    This sample demonstrates how the <code>Spreadsheet</code> component can efficiently import and export Excel
                    files by selectively skipping non-essential properties. These parsing and serialization options are designed
                    to enhance performance, particularly when dealing with large or complex Excel workbooks.
                    Excel workbook files can be imported and exported by providing 
                    <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#openurl"> openUrl </a> & 
                    <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#saveurl"> saveUrl </a> property.
                </p>
                <p>
                    During the import and export processes, you can configure the parsing and serilazation options to ignore
                    specific properties such as styles, charts, images, formulas, and more. These options can be dynamically set
                    using the 
                    <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#beforeopen"> beforeOpen </a> 
                    and <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#beforesave"> beforeSave </a> events,
                    allowing users to tailor the behavior based on file contents.
                </p>
                <p>Available Options:</p>
                <ul>
                    <li><b>ignoreStyle:</b> Skips cell styling such as font, color, borders, and alignment.</li>
                    <li><b>ignoreFormat:</b> Skips number formatting rules (e.g., currency, date formats).</li>
                    <li><b>ignoreChart:</b> Skips embedded chart objects.</li>
                    <li><b>ignoreImage:</b> Skips image objects embedded in the worksheet.</li>
                    <li><b>ignoreMergedCell:</b> Skips merged cell information.</li>
                    <li><b>ignoreFormula:</b> Skips formula cells and imports only the last calculated values.</li>
                    <li><b>ignoreValidation:</b> Skips data validation rules such as dropdowns or constraints.</li>
                    <li><b>ignoreConditionalFormat:</b> Skips conditional formatting rules that apply styles based on cell values.
                    </li>
                </ul>
                <p>
                    More information about improving import performance for large datasets can be found in
                    this <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/react/performance-best-practices"> documentation </a> section.
                </p>
                <p>
                    Looking for the full Next.js Spreadsheet Editor overview, features, pricing, and documentation? Visit the
                    <a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">Next.js Spreadsheet Editor</a> page.
                </p>
            </div>
            <style>
                {`
                    .control-section .control-wrapper {
                        height: 550px;
                    }
                    .property-section {
                        display: flex;
                        flex-direction: column;
                        gap: 15px;
                        margin-top: 20px;
                        padding: 15px;
                    }
                    .property {
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                        padding: 15px;
                        border: 1px solid #a5989887;
                        border-radius: 3px;
                    }
                `}
            </style>
        </div>
    );
}

export default ParsingAndSerialization;