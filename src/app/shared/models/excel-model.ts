export interface ColumnFieldDto {
  name: string;
  type: string;
  size: number;
  headerName?: string;
}


export class ExcelAllData {
  fileName: string;
  dataImage?: string;
  sheetData: ExcelSheetData[];

  constructor(sheetData: ExcelSheetData[], fileName: string, dataImage?: string) {
    this.sheetData = sheetData;
    this.fileName = fileName;
    this.dataImage = dataImage;
  }
}

export class ExcelSheetData {
  sheetName: string;
  tableData: any[][]
  columns: ExcelColumns[];
  title: string;

  constructor(tableData: any[][], sheetName: string, columns: ExcelColumns[], title: string,) {
    this.tableData = tableData;
    this.sheetName = sheetName;
    this.columns = columns;
    this.title = title;
  }
}


export class ExcelColumns {
  header: string;
  key: string;
  type: string;
  width: number;
  format?: string;
  alignment?: 'left' | 'center' | 'right';
  autoFit?: boolean;

  constructor(header: string, key: string, width: number, type: string, format: string, alignment?: 'left' | 'center' | 'right', autoFit?: boolean ) {
    this.header = header;
    this.key = key;
    this.type = type;
    this.width = width;
    this.format = format;
    this.alignment = alignment ?? 'center';
    this.autoFit = autoFit ?? false;
  }
}
