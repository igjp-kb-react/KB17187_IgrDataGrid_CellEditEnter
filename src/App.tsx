import { useRef } from "react";
import { IgrColumn, IgrGrid } from "@infragistics/igniteui-react-grids";
import { IgrToast } from "@infragistics/igniteui-react";
import type { IgrGridEditEventArgsDetail } from "@infragistics/igniteui-react-grids";

const sampleData = [
  { id: 1, name: "John", country: "USA", age: 37, editable: false },
  { id: 2, name: "Alice", country: "India", age: 32, editable: true },
  { id: 3, name: "Bob", country: "Korea", age: 25, editable: false },
  { id: 4, name: "Doe", country: "Japan", age: 20, editable: true },
  { id: 5, name: "Smith", country: "Germany", age: 45, editable: true },
  { id: 6, name: "Jane", country: "France", age: 29, editable: false },
];

export const App = () => {
  const toastRef = useRef<IgrToast>(null);
  // セルの編集が開始される前に呼び出されるイベントハンドラ
  const handleCellEditEnter = (args: CustomEvent<IgrGridEditEventArgsDetail>) => {
    const rowData = args.detail.rowData;
    const column = args.detail.column;
    // editable 列の値が false の場合、name 列の編集をキャンセルします
    if (!rowData.editable && column?.field === "name") {
      args.detail.cancel = true;
      if (toastRef.current) {
        toastRef.current.show();
      }
    } else {
      if (toastRef.current) {
        toastRef.current.hide();
      }
    }
  };

  return (
    <div style={{ maxWidth: 600, padding: 24, margin: "auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <IgrToast ref={toastRef}>
        <span>このセルは編集できません</span>
      </IgrToast>
      <IgrGrid
        data={sampleData}
        primaryKey="id"
        width="100%"
        height="300px"
        style={{ "--ig-size": "var(--ig-size-medium)" }}
        onCellEditEnter={handleCellEditEnter}
      >
        <IgrColumn field="name" header="Name" editable />
        <IgrColumn field="country" header="Country" editable />
        <IgrColumn field="age" header="Age" editable />
        <IgrColumn field="editable" header="Editable" editable dataType="boolean" />
      </IgrGrid>
    </div>
  );
};
