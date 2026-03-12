import { useMemo, useState } from "react";
import { Home, ArrowLeft } from "lucide-react";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Loading from "../../components/common/Loading";
// import { fetchCMSPage } from "../../redux/thunk/general.thunk";

const CmsPage = () => {
    const [loading] = useState(false);

    const { id } = useParams();



    const { cmsPages, cmsPagesLoading } = useSelector((state) => state.general);





    const cmsData = useMemo(() => {

        const data = cmsPages?.find((page) => {
            return Number(page?.id) === Number(id);
        });

        return {
            title: data?.title?.EN,
            content: data?.content?.EN,
        }
    }, [cmsPages, id])




    const navite = useNavigate();


    const handleGoBack = () => {
        navite("/");
    };




    if (cmsPagesLoading) {
        return <Loading />
    }


    console.log(cmsData.content , 'contend');


    return (
        <div className="min-h-screen bg-profile-pages">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-8xl mx-auto">
                    <CustomButton
                        onClick={handleGoBack}
                        className="flex flex-row !min-w-4 !min-h-4 items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors"
                    >
                        <ArrowLeft size={32} color="#35C5CD" />
                    </CustomButton>
                    <div className="bg-card rounded-lg shadow-sm">
                        <div className="border-b p-6">
                            <h1 className="text-3xl font-bold text-gray-to-white-900">
                                {cmsData.title}
                            </h1>
                        </div>
                        <div className="p-6">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                                </div>
                            ) : (
                                <div
                                    className="cms-content"
                                    dangerouslySetInnerHTML={{ __html: cmsData.content }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CmsPage;
