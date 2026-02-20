export const mergeSelectedIds = (
  existingIds: number[],
  newIds: number[]
) => { return Array.from(new Set([...existingIds, ...newIds]));};

       export const removePageIds = (
      existingIds: number[],
        pageIds: number[]) => {return existingIds.filter((id) => !pageIds.includes(id));};