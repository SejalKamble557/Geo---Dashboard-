import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
// Import the cluster component
import MarkerClusterGroup from 'react-leaflet-cluster';

// Fix for default marker icons in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapController({ data, selectedId }) {
    const map = useMap();

    useEffect(() => {
        map.invalidateSize();

        if (selectedId) {
            const selectedProject = data.find(p => p.id === selectedId);
            if (selectedProject && selectedProject.lat && selectedProject.lng) {
                map.flyTo([selectedProject.lat, selectedProject.lng], 12, {
                    duration: 1.5,
                    easeLinearity: 0.25
                });
            }
        }
    }, [selectedId, data, map]);

    return null;
}

const MapView = ({ data, selectedId, onSelect }) => {
    return (
        <div className="map-wrapper" style={{ height: "100%", width: "100%" }}>
            <MapContainer
                center={[19.076, 72.8777]}
                zoom={5}
                style={{ height: "100%", width: "100%" }}
                // Optimization: Prefer Canvas rendering for better performance with thousands of lines/shapes
                preferCanvas={true}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />

                <MapController data={data} selectedId={selectedId} />

                {/* MarkerClusterGroup wraps the markers. 
                    chunkedLoading: processes markers in batches to keep UI responsive.
                */}
                <MarkerClusterGroup
                    chunkedLoading={true}
                    maxClusterRadius={50}
                >
                    {data?.map((item) => (
                        item.lat && item.lng && (
                            <Marker
                                key={item.id}
                                position={[item.lat, item.lng]}
                                eventHandlers={{
                                    click: () => onSelect(item.id),
                                }}
                            >
                                <Popup>
                                    <strong>{item.project}</strong><br />
                                    Status: {item.status}<br />
                                    Updated: {item.updated || 'N/A'}
                                </Popup>
                            </Marker>
                        )
                    ))}
                </MarkerClusterGroup>
            </MapContainer>
        </div>
    );
};

export default MapView;