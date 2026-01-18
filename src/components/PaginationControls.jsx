function PaginationControls({
    page,
    pageSize,
    totalCount,
    isLoading,
    onPageChange
}) {
    const totalPages = Math.ceil(totalCount/pageSize);
    if(totalPages <= 1) return null;

    return (
        <div>
            <button 
                disabled={page===0||isLoading}
                onClick={()=> onPageChange(page-1)}
            >
                Prev
            </button>

            {
                [...Array(totalPages)].map((_, i) => 
                    (<button 
                        key={i}
                        disabled={i===page || isLoading}
                        onClick={()=>onPageChange(i)}
                        style={{
                            margin: '0 4px',
                            fontWeight: i===page ? 'bold': 'normal'
                        }}
                     >
                        {i+1}
                    </button>)
                )
            }

            <button 
                disabled={page===totalPages-1||isLoading}
                onClick={()=> onPageChange(page+1)}
            >
                Next
            </button>
            
        </div>
    )
}

export default PaginationControls