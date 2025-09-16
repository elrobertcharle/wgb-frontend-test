import Image from 'next/image'

type Props = {
    imageUrl: string
    title?: string
    description?: string
}


const TourItemDetail: React.FC<Props> = ({
    imageUrl,
    title,
    description
}) => {
    return (
        <div className="flex flex-col items-center">
            <div className="flex items-center gap-6 text-base-content">
                <img
                    src={imageUrl}
                    alt="avatar"
                    className="inline-block text-base-content object-cover object-center w-11 h-11 rounded-md  "

                />
                <div>
                    <p className="  font-bold ">{title}</p>
                    <p className=" text-base-400 ">{description}</p>
                </div>
            </div>


        </div>)
}

export default TourItemDetail;