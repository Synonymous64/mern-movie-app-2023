import { useEffect, useState } from "react";
import { SwiperSlide } from "swiper/react";
import { toast } from "react-toastify";
import mediaApi from "../../api/modules/media.api";
import SwiperRow from "./SwiperRow";
import MediaItem, { MediaItemSkeleton } from "./MediaItem";

// Fetches one category list and shows it as a scrolling row.
const MediaSlide = ({ mediaType, mediaCategory, medias: initialMedias }) => {
    const [medias, setMedias] = useState(initialMedias ?? []);
    const [loading, setLoading] = useState(!initialMedias);

    useEffect(() => {
        if (initialMedias) {
            setMedias(initialMedias);
            return;
        }
        let ignore = false;
        const getMedias = async () => {
            setLoading(true);
            const { response, err } = await mediaApi.getList({ mediaType, mediaCategory, page: 1 });
            if (ignore) return;
            setLoading(false);
            if (response) setMedias(response.results);
            if (err) toast.error(err.message, { toastId: "media-slide-error" });
        };
        getMedias();
        return () => { ignore = true; };
    }, [mediaType, mediaCategory, initialMedias]);

    return (
        <SwiperRow>
            {loading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <SwiperSlide key={`s-${i}`}><MediaItemSkeleton /></SwiperSlide>
                ))
                : medias.map((media) => (
                    <SwiperSlide key={`${media.media_type || mediaType}-${media.id}`}>
                        <MediaItem media={media} mediaType={media.media_type || mediaType} />
                    </SwiperSlide>
                ))}
        </SwiperRow>
    );
};

export default MediaSlide;
