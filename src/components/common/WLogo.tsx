import React from 'react';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
    className?: string;
}

const WLogo: React.FC<LogoProps> = ({ className, ...props }) => {
    return (

        <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="57" height="36" viewBox="0 0 57 36" className={className || "w-[57px] h-[36px]"} {...props}>
            <defs>
                <clipPath id="clip-path">
                    <rect id="Rectangle_4768" data-name="Rectangle 4768" width="57" height="36" transform="translate(0 -0.31)" fill="currentColor" />
                </clipPath>
            </defs>
            <g id="Group_17995" data-name="Group 17995" transform="translate(-0.414 -1.419)">
                <g id="Group_17994" data-name="Group 17994" transform="translate(0.413 1.73)" clip-path="url(#clip-path)">
                    <path id="Path_49323" data-name="Path 49323" d="M51.6,2C48.786,8.274,37.975,32.538,36.294,36.317H24.162c-.866-1.945-4.284-9.618-7.826-17.561,2.229-5,4.167-9.337,5.776-12.92,2.55,5.711,7.015,15.713,7.329,16.414l.791,1.782.791-1.782C31.43,21.332,38.7,5.041,40.061,2Z" transform="translate(6.21 -1.469)" fill="currentColor" />
                    <path id="Path_49324" data-name="Path 49324" d="M11.545,2l1.079,2.4c1.739,3.882,3.917,8.763,6.658,14.922,2.9,6.505,5.681,12.777,7.551,16.991H15.309l-1.1-2.486c-1.966-4.419-4.323-9.725-6.661-14.972C4.242,11.451,1.767,5.919,0,2Z" transform="translate(-0.813 -1.469)" fill="currentColor" />
                </g>
            </g>
        </svg>


    );
};

export default WLogo;