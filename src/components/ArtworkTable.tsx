import { useState } from "react";
  import { DataTable } from "primereact/datatable";
    import type { DataTablePageEvent, DataTableSelectionMultipleChangeEvent } from "primereact/datatable";
 import { Column } from "primereact/column";
   import { useArtworks } from "../hooks/useArtworks";
   import type { Artwork } from "../types/artwork";
   import CustomSelectPanel from "./CustomSelectPanel";

      const ROWS = 12;

      const ArtworkTable = () => {
  
            const  [page, setPage] = useState(1);
           const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const { data, total, loading } = useArtworks(page, ROWS);


      const selectedRows = data.filter((row: Artwork) =>
    
selectedIds.includes(row.id)
  );

  const onPageChange = (e: DataTablePageEvent) => {
    setPage((e.page ?? 0) + 1); };

  const onSelectionChange = (
    
    e: DataTableSelectionMultipleChangeEvent<Artwork[]>
         ) => {
        const pageIds = data.map((row: Artwork) => row.id);
             const newSelectedRows: Artwork[] = e.value;
                 const newSelectedIds = newSelectedRows.map((row) => row.id);

    const remainingIds = selectedIds.filter(
      
      (id) => !pageIds.includes(id));

        setSelectedIds([...remainingIds, ...newSelectedIds]);};

        return (
           <div>
       <CustomSelectPanel data={data} selectedIds={selectedIds} setSelectedIds={setSelectedIds}/>

      <DataTable value={data} paginator rows={ROWS} totalRecords={total} lazy loading={loading}  first={(page - 1) * ROWS} onPage={onPageChange} selectionMode="multiple" selection={selectedRows}   onSelectionChange={onSelectionChange} dataKey="id"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
               <Column field="title" header="Title" />
                <Column field="place_of_origin" header="Origin" />
                <Column field="artist_display" header="Artist" />
                  <Column field="inscriptions" header="Inscriptions" />
                     <Column field="date_start" header="Start" />
        <Column field="date_end" header="End" />
               </DataTable>
    </div>
  );
};

export default ArtworkTable;