import React from 'react';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
    className?: string;
    backgroundColor?: string;
    textColor?: string;
}

const FooterLogo: React.FC<LogoProps> = ({
    className,
    backgroundColor = '#1e5854',
    textColor = '#f1e6d4',
    ...props
}) => {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            xmlnsXlink="http://www.w3.org/1999/xlink" 
            width="95.563" 
            height="98.282" 
            viewBox="0 0 95 95"
            className={className || "w-[95px] h-[95px]"}
            {...props}
        >
            <defs>
                <linearGradient
                    id="linear-gradient"
                    y1="-0.119"
                    x2="1.048"
                    y2="1.065"
                    gradientUnits="objectBoundingBox">
                    <stop offset="0" stop-color="#fff" />
                    <stop offset="1" stop-color="#bcbcbc" stop-opacity="0.2" />
                </linearGradient>
                <filter
                    id="Rectangle_4891"
                    x="0"
                    y="2.718"
                    width="95.563"
                    height="95.563"
                    filterUnits="userSpaceOnUse">
                    <feOffset dy="3" input="SourceAlpha" />
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feFlood flood-opacity="0.161" />
                    <feComposite operator="in" in2="blur" />
                    <feComposite in="SourceGraphic" />
                </filter>
                <clipPath id="clip-path">
                    <rect
                        id="Rectangle_4768"
                        data-name="Rectangle 4768"
                        width="45.372"
                        height="28.656"
                        fill="#f1e6d4" />
                </clipPath>
            </defs>
            <g id="Group_18249" data-name="Group 18249" transform="translate(6.282 6)">
                <rect
                    id="Rectangle_4827"
                    data-name="Rectangle 4827"
                    width="95"
                    height="95"
                    rx="34"
                    transform="translate(-6 -6)"
                    fill="url(#linear-gradient)"
                />
                <g transform="matrix(1, 0, 0, 1, -6.28, -6)" filter="url(#Rectangle_4891)">
                    <rect
                        id="Rectangle_4891-2"
                        data-name="Rectangle 4891"
                        width="77.563"
                        height="77.563"
                        rx="27"
                        transform="translate(9 8.72)"
                        fill={backgroundColor}
                    />
                </g>
                <g
                    id="Group_18137"
                    data-name="Group 18137"
                    transform="translate(18.762 27.123)"
                >
                    <g
                        id="Group_17994"
                        data-name="Group 17994"
                        transform="translate(0 0)"
                        clip-path="url(#clip-path)"
                    >
                        <path
                            id="Path_49323"
                            data-name="Path 49323"
                            d="M44.409,2C42.166,6.994,33.56,26.308,32.223,29.316H22.565c-.689-1.548-3.41-7.656-6.23-13.979,1.774-3.982,3.317-7.432,4.6-10.284,2.03,4.546,5.584,12.507,5.834,13.066l.63,1.418.63-1.418c.324-.731,6.113-13.7,7.194-16.119Z"
                            transform="translate(1.61 -1.33)"
                            fill={textColor}
                        />
                        <path
                            id="Path_49324"
                            data-name="Path 49324"
                            d="M9.19,2l.859,1.914c1.384,3.09,3.118,6.975,5.3,11.878,2.305,5.178,4.522,10.171,6.011,13.525H12.186l-.878-1.979C9.742,23.82,7.867,19.6,6.006,15.42,3.377,9.523,1.407,5.119,0,2Z"
                            transform="translate(-0.647 -1.33)"
                            fill={textColor}
                        />
                    </g>
                </g>
            </g>
        </svg>
    );
};

export default FooterLogo;