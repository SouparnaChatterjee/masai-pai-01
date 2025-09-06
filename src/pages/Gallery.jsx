import { useEffect, useState } from "react";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../firebase";
import InfiniteScroll from "react-infinite-scroll-component";
import PhotoCard from "../components/PhotoCard";
import PhotoModal from "../components/PhotoModal";
import SearchBar from "../components/SearchBar";
import SortDropdown from "../components/SortDropdown";
import UploadPhoto from "../components/UploadPhoto";

function Gallery(){
    const [photos,setPhotos]=useState([]);
    const [filteredPhotos, setFilteredPhotos]=useState([]);
    const [selectedPhoto, setSelectedPhoto]=useState(null);
    const [sortOrder, setSortOrder]=useState("asc");

    useEffect(()=>{
        const q=query(collection(db,photos),orderBy("title",sortOrder));
        const unsubscribe=onSnapshot(q,(snapshot)=>({id:doc.id, ...doc.data()}));
        setPhotos(data);
        setFilteredPhotos(data);
    });
    return(
        <div className="flex justify-between items-center p-4">
            <SearchBar photos={photos} setFilteredPhotos={setFilteredPhotos}/>
            <SortDropdown setSortOrder={setSortOrder}/>
            <UploadPhoto/>
        </div>
       {selectedPhoto && (PhotoModal photo={selectedPhoto} onClose={()=>setSelectedPhoto(null)}/>)}
    </div>
    );
}

export default Gallery.;