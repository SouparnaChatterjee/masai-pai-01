function PhotoCard({ photo, onClick }) {
    return (
        <div onClick={onClick} className="cursor-pointer rounded-lg shadow-md overflow-hidden">
            <img src={photo.url} alt={photo.title} className="w-full h-48 object-cover" />
            <div className="p-2 text-center">
                <h3 className="text-sm font-semibold">{photo.title}</h3>
            </div>
        </div>
    );
}

export default PhotoCard;