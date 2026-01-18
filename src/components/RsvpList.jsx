function RsvpList({data , isLoading, isError}) {
    if(isLoading){
        return <div>⏳ Loading...</div>
    }
    if(isError){
        return <div>😭 Failed to load RSVp </div>
    }
    if(!data || data.count === 0){
        return <div>🤯 Woah! No one RSVPed yet!</div>
    }
    return (
        <div>
            <h2>Attendees List (total: {data.count})</h2>
            <ul>
                {data.attendees.map(({name}, idx) =>
                    <li  
                        style={{ padding: '10px'}} 
                        key={idx}>{name}
                    </li>
                )}
            </ul>
        </div>
    )
}

export default RsvpList;