// icons here
import { Icon } from '@wordpress/icons';
import { useEffect, useMemo, useState } from '@wordpress/element';
import { SVG, Path, Circle, Rect, G } from '@wordpress/primitives';
import { useDeepMemo } from '@siteleads/core';

export * as flags from './flags';

export const Widget1 = (
	<SVG
		width="47"
		height="47"
		viewBox="0 0 47 47"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Circle cx="23.7258" cy="23.5" r="22.7145" fill="currentColor" />
		<Path
			d="M30.814 15.8954C31.7749 15.5596 32.698 16.4827 32.3622 17.4436L26.7585 33.4556C26.3944 34.494 24.9473 34.5527 24.5009 33.5473L21.797 27.4641L25.6028 23.6574C25.7281 23.5229 25.7963 23.3451 25.793 23.1613C25.7898 22.9775 25.7153 22.8022 25.5854 22.6722C25.4554 22.5423 25.2801 22.4678 25.0963 22.4646C24.9125 22.4613 24.7347 22.5295 24.6002 22.6548L20.7935 26.4606L14.7103 23.7567C13.7049 23.3093 13.7645 21.8632 14.802 21.4991L30.814 15.8954Z"
			fill="var(--sl-icon-color, white)"
		/>
	</SVG>
);

export const Widget2 = (
	<SVG
		width="48"
		height="47"
		viewBox="0 0 48 47"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Rect
			x="1.17261"
			y="0.785522"
			width="45.4289"
			height="45.4289"
			rx="22"
			fill="currentColor"
		/>
		<Path
			d="M24.4194 15.488C29.6211 15.488 33.8771 18.8739 33.8771 23.0542C33.8771 27.2346 29.6211 30.6204 24.4194 30.6204C23.2466 30.6204 22.1211 30.4502 21.0808 30.1475C18.3191 32.512 14.9616 32.512 14.9616 32.512C17.1653 30.3083 17.5152 28.8235 17.5625 28.256C15.9547 26.9035 14.9616 25.0687 14.9616 23.0542C14.9616 18.8739 19.2176 15.488 24.4194 15.488Z"
			fill="var(--sl-icon-color, white)"
		/>
	</SVG>
);

export const Widget3 = (
	<SVG
		width="48"
		height="47"
		viewBox="0 0 48 47"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Rect
			x="1.33392"
			y="0.785522"
			width="45.4289"
			height="45.4289"
			rx="22"
			fill="currentColor"
		/>
		<Path
			d="M15.1229 34.4577V17.4338C15.1229 16.9136 15.3082 16.4685 15.679 16.0984C16.0497 15.7282 16.4949 15.5429 17.0144 15.5422H32.1468C32.667 15.5422 33.1124 15.7276 33.4832 16.0984C33.8539 16.4691 34.039 16.9142 34.0384 17.4338V28.7831C34.0384 29.3033 33.8533 29.7487 33.4832 30.1195C33.1131 30.4902 32.6676 30.6753 32.1468 30.6746H18.906L15.1229 34.4577ZM18.906 26.8915H26.4722V25H18.906V26.8915ZM18.906 24.0542H30.2553V22.1627H18.906V24.0542ZM18.906 21.2169H30.2553V19.3253H18.906V21.2169Z"
			fill="var(--sl-icon-color, white)"
		/>
	</SVG>
);

export const Widget4 = (
	<SVG
		width="47"
		height="47"
		viewBox="0 0 47 47"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Rect
			x="0.495239"
			y="0.785522"
			width="45.4289"
			height="45.4289"
			rx="22"
			fill="currentColor"
		/>
		<Path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M23.7419 13.8329C18.1268 13.8329 13.5748 18.3849 13.5748 24C13.5748 25.7553 14.0203 27.4095 14.8043 28.8518L14.06 32.8552C14.0391 32.9684 14.046 33.0849 14.0801 33.1948C14.1142 33.3047 14.1746 33.4046 14.2559 33.4859C14.3373 33.5673 14.4372 33.6276 14.5471 33.6618C14.657 33.6959 14.7735 33.7028 14.8866 33.6819L18.8901 32.9366C20.3788 33.7465 22.0471 34.1696 23.7419 34.167C29.357 34.167 33.909 29.615 33.909 24C33.909 18.3849 29.357 13.8329 23.7419 13.8329ZM28.4708 22.8177C28.1572 22.8177 27.8565 22.9423 27.6348 23.164C27.4131 23.3857 27.2886 23.6864 27.2886 24C27.2886 24.3135 27.4131 24.6142 27.6348 24.8359C27.8565 25.0576 28.1572 25.1822 28.4708 25.1822C28.7843 25.1822 29.085 25.0576 29.3067 24.8359C29.5284 24.6142 29.653 24.3135 29.653 24C29.653 23.6864 29.5284 23.3857 29.3067 23.164C29.085 22.9423 28.7843 22.8177 28.4708 22.8177ZM22.5597 24C22.5597 23.6864 22.6842 23.3857 22.9059 23.164C23.1277 22.9423 23.4284 22.8177 23.7419 22.8177C24.0554 22.8177 24.3561 22.9423 24.5779 23.164C24.7996 23.3857 24.9241 23.6864 24.9241 24C24.9241 24.3135 24.7996 24.6142 24.5779 24.8359C24.3561 25.0576 24.0554 25.1822 23.7419 25.1822C23.4284 25.1822 23.1277 25.0576 22.9059 24.8359C22.6842 24.6142 22.5597 24.3135 22.5597 24ZM19.013 22.8177C18.6995 22.8177 18.3988 22.9423 18.1771 23.164C17.9554 23.3857 17.8308 23.6864 17.8308 24C17.8308 24.3135 17.9554 24.6142 18.1771 24.8359C18.3988 25.0576 18.6995 25.1822 19.013 25.1822C19.3266 25.1822 19.6273 25.0576 19.849 24.8359C20.0707 24.6142 20.1953 24.3135 20.1953 24C20.1953 23.6864 20.0707 23.3857 19.849 23.164C19.6273 22.9423 19.3266 22.8177 19.013 22.8177Z"
			fill="var(--sl-icon-color, white)"
		/>
	</SVG>
);

export const Eye = (
	<SVG viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
		<Path
			d="M11.0001 8.25C11.7294 8.25 12.4289 8.53973 12.9446 9.05546C13.4604 9.57118 13.7501 10.2707 13.7501 11C13.7501 11.7293 13.4604 12.4288 12.9446 12.9445C12.4289 13.4603 11.7294 13.75 11.0001 13.75C10.2707 13.75 9.57126 13.4603 9.05554 12.9445C8.53981 12.4288 8.25008 11.7293 8.25008 11C8.25008 10.2707 8.53981 9.57118 9.05554 9.05546C9.57126 8.53973 10.2707 8.25 11.0001 8.25ZM11.0001 4.125C15.5834 4.125 19.4976 6.97583 21.0834 11C19.4976 15.0242 15.5834 17.875 11.0001 17.875C6.41675 17.875 2.50258 15.0242 0.916748 11C2.50258 6.97583 6.41675 4.125 11.0001 4.125ZM2.91508 11C3.65598 12.5128 4.80644 13.7874 6.23569 14.6788C7.66493 15.5703 9.31561 16.0429 11.0001 16.0429C12.6846 16.0429 14.3352 15.5703 15.7645 14.6788C17.1937 13.7874 18.3442 12.5128 19.0851 11C18.3442 9.48722 17.1937 8.21265 15.7645 7.32118C14.3352 6.42972 12.6846 5.95712 11.0001 5.95712C9.31561 5.95712 7.66493 6.42972 6.23569 7.32118C4.80644 8.21265 3.65598 9.48722 2.91508 11Z"
			fill="currentColor"
		/>
	</SVG>
);
export const Edit = (
	<SVG viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
		<Path
			d="M4.58333 17.4167H5.88958L14.85 8.45625L13.5437 7.15L4.58333 16.1104V17.4167ZM2.75 19.25V15.3542L14.85 3.27708C15.0333 3.10903 15.2359 2.97917 15.4578 2.8875C15.6796 2.79583 15.9124 2.75 16.1562 2.75C16.4001 2.75 16.6369 2.79583 16.8667 2.8875C17.0964 2.97917 17.2951 3.11667 17.4625 3.3L18.7229 4.58333C18.9062 4.75139 19.0401 4.95 19.1244 5.17917C19.2088 5.40833 19.2506 5.6375 19.25 5.86667C19.25 6.11111 19.2081 6.34425 19.1244 6.56608C19.0407 6.78792 18.9069 6.99019 18.7229 7.17292L6.64583 19.25H2.75ZM14.1854 7.81458L13.5437 7.15L14.85 8.45625L14.1854 7.81458Z"
			fill="currentColor"
		/>
	</SVG>
);

export const Phone = (
	<SVG fill="none" viewBox="0 0 39 39" xmlns="http://www.w3.org/2000/svg">
		<Circle cx="19.439" cy="19.439" r="19.439" fill="currentColor" />
		<Path
			d="M28.465 23.99c-1.641-.15-3.133-.597-4.625-1.194-.746-.298-1.64 0-1.939.746l-1.044 1.79c-3.133-1.64-5.669-4.326-7.31-7.31l1.94-1.044c.745-.298 1.044-1.193.745-1.94-.596-1.49-1.044-3.132-1.193-4.624 0-.746-.746-1.342-1.492-1.342h-3.73c-.447 0-.745.298-.745.746 0 2.983.596 5.967 1.94 8.652 1.938 4.177 5.37 7.459 9.397 9.398 2.685 1.343 5.669 1.94 8.652 1.94.448 0 .746-.3.746-.747v-3.58c0-.895-.596-1.492-1.342-1.492z"
			fill="#fff"
		/>
	</SVG>
);

export const AiAgentMessages = (
	<SVG
		width="23"
		height="18"
		viewBox="0 0 23 18"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M15.54 0.0100002H3.6C1.61 0.0100002 0 1.62 0 3.61V13.66L2.27 11.56H15.54C17.53 11.56 19.14 9.95 19.14 7.96V3.6C19.14 1.61 17.53 0 15.54 0V0.0100002ZM7.19 6.98C6.83 6.98 6.54 6.69 6.54 6.33C6.54 5.97 6.83 5.68 7.19 5.68C7.55 5.68 7.84 5.97 7.84 6.33C7.84 6.69 7.55 6.98 7.19 6.98ZM9.56 6.98C9.2 6.98 8.91 6.69 8.91 6.33C8.91 5.97 9.2 5.68 9.56 5.68C9.92 5.68 10.21 5.97 10.21 6.33C10.21 6.69 9.92 6.98 9.56 6.98ZM11.94 6.98C11.58 6.98 11.29 6.69 11.29 6.33C11.29 5.97 11.58 5.68 11.94 5.68C12.3 5.68 12.59 5.97 12.59 6.33C12.59 6.69 12.3 6.98 11.94 6.98Z"
			fill="var(--sl-icon-color, #2363EB)"
		/>
		<Path
			opacity="0.8"
			d="M22.72 15.2201V7.26012C22.72 5.69012 21.72 4.36012 20.32 3.87012V7.96012C20.32 8.74012 20.13 9.48012 19.8 10.1301C19.65 10.4201 19.48 10.6901 19.27 10.9401C19.23 10.9901 19.18 11.0401 19.14 11.0901C19.02 11.2301 18.88 11.3601 18.75 11.4901C18.58 11.6401 18.41 11.7801 18.23 11.9101C18.06 12.0201 17.89 12.1201 17.71 12.2201C17.54 12.3101 17.37 12.3801 17.19 12.4501C17.02 12.5101 16.84 12.5701 16.66 12.6101C16.49 12.6501 16.31 12.6801 16.14 12.7101C15.97 12.7301 15.79 12.7401 15.62 12.7501C15.6 12.7501 15.58 12.7501 15.57 12.7501H3.79999C4.26999 14.1901 5.61999 15.2301 7.21999 15.2301H20.49L22.77 17.3301V15.2301L22.72 15.2201Z"
			fill="var(--sl-icon-color, #2363EB)"
			fillOpacity="0.8"
		/>
	</SVG>
);

export const ChatChannel = (
	<svg
		width="20"
		height="20"
		viewBox="0 0 20 20"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z"
			fill="currentColor"
		/>
		<path
			d="M12.5547 4.67855H5.21344C3.9899 4.67855 3 5.66845 3 6.89199V13.0712L4.3957 11.78H12.5547C13.7782 11.78 14.7681 10.7901 14.7681 9.56656V6.88584C14.7681 5.6623 13.7782 4.6724 12.5547 4.6724V4.67855ZM7.42073 8.96401C7.19939 8.96401 7.02108 8.78571 7.02108 8.56436C7.02108 8.34302 7.19939 8.16471 7.42073 8.16471C7.64208 8.16471 7.82038 8.34302 7.82038 8.56436C7.82038 8.78571 7.64208 8.96401 7.42073 8.96401ZM8.87791 8.96401C8.65657 8.96401 8.47826 8.78571 8.47826 8.56436C8.47826 8.34302 8.65657 8.16471 8.87791 8.16471C9.09926 8.16471 9.27756 8.34302 9.27756 8.56436C9.27756 8.78571 9.09926 8.96401 8.87791 8.96401ZM10.3412 8.96401C10.1199 8.96401 9.9416 8.78571 9.9416 8.56436C9.9416 8.34302 10.1199 8.16471 10.3412 8.16471C10.5626 8.16471 10.7409 8.34302 10.7409 8.56436C10.7409 8.78571 10.5626 8.96401 10.3412 8.96401Z"
			fill="var(--sl-icon-color, #7C3AED)"
		/>
		<path
			opacity="0.8"
			d="M16.9693 14.0303V9.13616C16.9693 8.17085 16.3544 7.35311 15.4937 7.05184V9.56655C15.4937 10.0461 15.3768 10.5011 15.1739 10.9008C15.0817 11.0791 14.9772 11.2451 14.8481 11.3988C14.8235 11.4295 14.7927 11.4603 14.7681 11.491C14.6944 11.5771 14.6083 11.657 14.5284 11.737C14.4238 11.8292 14.3193 11.9153 14.2086 11.9952C14.1041 12.0628 13.9996 12.1243 13.8889 12.1858C13.7844 12.2411 13.6799 12.2842 13.5692 12.3272C13.4647 12.3641 13.354 12.401 13.2433 12.4256C13.1388 12.4502 13.0281 12.4686 12.9236 12.4871C12.8191 12.4994 12.7084 12.5055 12.6039 12.5117C12.5916 12.5117 12.5793 12.5117 12.5731 12.5117H5.33643C5.6254 13.397 6.45544 14.0365 7.43919 14.0365H15.5982L17 15.3276V14.0365L16.9693 14.0303Z"
			fill="var(--sl-icon-color, #7C3AED)"
			fillOpacity="0.8"
		/>
	</svg>
);

export const ColorPickerIcon = (
	<SVG
		width="19"
		height="18"
		viewBox="0 0 19 18"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M16.0095 2.20615C15.8021 1.99872 15.5559 1.83418 15.2849 1.72192C15.0139 1.60966 14.7235 1.55188 14.4302 1.55188C14.1368 1.55188 13.8464 1.60966 13.5754 1.72192C13.3044 1.83418 13.0582 1.99872 12.8508 2.20615L11.2711 3.78514L10.7447 3.25806C10.6756 3.18895 10.5935 3.13413 10.5031 3.09674C10.4128 3.05935 10.3159 3.04013 10.2182 3.04016C10.1204 3.04019 10.0236 3.05949 9.93323 3.09694C9.8429 3.13439 9.76084 3.18927 9.69172 3.25844C9.6226 3.3276 9.56778 3.40971 9.53039 3.50006C9.49301 3.59041 9.47378 3.68725 9.47382 3.78503C9.47385 3.88281 9.49314 3.97963 9.5306 4.06996C9.56805 4.16028 9.62292 4.24235 9.69209 4.31147L13.9035 8.5221C14.0444 8.65445 14.2313 8.72678 14.4246 8.72378C14.618 8.72078 14.8025 8.64268 14.9393 8.50601C15.0761 8.36934 15.1543 8.18483 15.1574 7.9915C15.1606 7.79818 15.0884 7.61122 14.9561 7.47018L14.4298 6.94386L16.0095 5.36412C16.4282 4.94531 16.6634 4.37734 16.6634 3.78514C16.6634 3.19293 16.4282 2.62497 16.0095 2.20615Z"
			fill="white"
		/>
		<Path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M9.71518 5.3418L3.92482 11.1329C3.59797 11.4594 3.38043 11.8793 3.30216 12.3346C3.2239 12.7899 3.28876 13.2583 3.48782 13.6752L2.32275 14.8403L3.37541 15.8937L4.54048 14.7279C4.95732 14.927 5.42567 14.992 5.88099 14.9139C6.3363 14.8358 6.75619 14.6183 7.08279 14.2916L12.8732 8.50126L9.71518 5.3418ZM10.7678 8.50051L9.71518 7.44786L4.97748 12.1856C4.84187 12.326 4.76683 12.514 4.76853 12.7092C4.77022 12.9044 4.84852 13.0911 4.98655 13.2292C5.12457 13.3672 5.31129 13.4455 5.50648 13.4472C5.70168 13.4489 5.88973 13.3738 6.03013 13.2382L10.7678 8.50051Z"
			fill="white"
		/>
	</SVG>
);

export const Upload = (
	<SVG
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M11 16V7.85L8.4 10.45L7 9L12 4L17 9L15.6 10.45L13 7.85V16H11ZM6 20C5.45 20 4.97933 19.8043 4.588 19.413C4.19667 19.0217 4.00067 18.5507 4 18V15H6V18H18V15H20V18C20 18.55 19.8043 19.021 19.413 19.413C19.0217 19.805 18.5507 20.0007 18 20H6Z"
			fill="currentColor"
		/>
	</SVG>
);

export const ArrowPrev = (
	<SVG
		width="12"
		height="8"
		viewBox="0 0 12 8"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M0.75 4H11.25M0.75 4L3.75 1M0.75 4L3.75 7"
			stroke="#061236"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</SVG>
);

export const ArrowNext = (
	<SVG
		width="12"
		height="8"
		viewBox="0 0 12 8"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M11.25 4L0.75 4M11.25 4L8.25 7M11.25 4L8.25 1"
			stroke="#061236"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</SVG>
);

export const Trash = (
	<SVG
		width="10"
		height="12"
		viewBox="0 0 10 12"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M1.00004 10.6667C1.00004 11.0203 1.14052 11.3594 1.39056 11.6095C1.64061 11.8595 1.97975 12 2.33337 12H7.66671C8.02033 12 8.35947 11.8595 8.60952 11.6095C8.85956 11.3594 9.00004 11.0203 9.00004 10.6667V2.66667H1.00004V10.6667ZM2.33337 4H7.66671V10.6667H2.33337V4ZM7.33337 0.666667L6.66671 0H3.33337L2.66671 0.666667H0.333374V2H9.66671V0.666667H7.33337Z"
			fill="#1D283A"
			fillOpacity="0.6"
		/>
	</SVG>
);

export const Square = (
	<SVG
		width="30"
		height="30"
		viewBox="0 0 30 30"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Rect
			x="1"
			y="1"
			width="28"
			height="28"
			rx="3"
			stroke="currentColor"
			strokeWidth="2"
		/>
		<Rect
			x="7.89478"
			y="7.89474"
			width="14.2105"
			height="14.2105"
			rx="4"
			fill="currentColor"
		/>
	</SVG>
);

export const ExternalLink = (
	<SVG
		width="14"
		height="14"
		viewBox="0 0 14 14"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M12.25 12.25H1.75V1.75H7V0.25H1.75C1.35218 0.25 0.970644 0.408035 0.68934 0.68934C0.408035 0.970644 0.25 1.35218 0.25 1.75V12.25C0.25 12.6478 0.408035 13.0294 0.68934 13.3107C0.970644 13.592 1.35218 13.75 1.75 13.75H12.25C13.075 13.75 13.75 13.075 13.75 12.25V7H12.25V12.25ZM8.5 0.25V1.75H11.1925L3.82 9.1225L4.8775 10.18L12.25 2.8075V5.5H13.75V0.25H8.5Z"
			fill="currentColor"
		/>
	</SVG>
);

export const AngleDownArrow = (
	<SVG
		width="10"
		height="7"
		viewBox="0 0 10 7"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M9.53003 0.469971C9.67048 0.610596 9.74937 0.80122 9.74937 0.999971C9.74937 1.19872 9.67048 1.38935 9.53003 1.52997L5.00003 6.05997L0.470031 1.52997C0.396344 1.46131 0.337242 1.37851 0.29625 1.28651C0.255258 1.19451 0.233217 1.0952 0.23144 0.994493C0.229663 0.89379 0.248188 0.793761 0.285909 0.700373C0.32363 0.606985 0.379774 0.522152 0.450993 0.450933C0.522212 0.379714 0.607045 0.323569 0.700434 0.285848C0.793822 0.248127 0.893851 0.229602 0.994554 0.231379C1.09526 0.233156 1.19457 0.255198 1.28657 0.29619C1.37857 0.337182 1.46137 0.396284 1.53003 0.469971L5.00003 3.93997L8.47003 0.469971C8.61066 0.329521 8.80128 0.250631 9.00003 0.250631C9.19878 0.250631 9.38941 0.329521 9.53003 0.469971Z"
			fill="currentColor"
		/>
	</SVG>
);

export const Save = (
	<SVG viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
		<Path
			d="M18 4V16C18 16.55 17.8043 17.021 17.413 17.413C17.0217 17.805 16.5507 18.0007 16 18H2C1.45 18 0.979333 17.8043 0.588 17.413C0.196667 17.0217 0.000666667 16.5507 0 16V2C0 1.45 0.196 0.979333 0.588 0.588C0.98 0.196667 1.45067 0.000666667 2 0H14L18 4ZM9 15C9.83333 15 10.5417 14.7083 11.125 14.125C11.7083 13.5417 12 12.8333 12 12C12 11.1667 11.7083 10.4583 11.125 9.875C10.5417 9.29167 9.83333 9 9 9C8.16667 9 7.45833 9.29167 6.875 9.875C6.29167 10.4583 6 11.1667 6 12C6 12.8333 6.29167 13.5417 6.875 14.125C7.45833 14.7083 8.16667 15 9 15ZM3 7H12V3H3V7Z"
			fill="white"
		/>
	</SVG>
);

export const EmojiIcon = (
	<SVG viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
		<Path d="M0 14.98H14V0.98H0V14.98Z" fill="black" />
	</SVG>
);

export const Check = (
	<SVG
		width="18"
		height="18"
		viewBox="0 0 18 18"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M9 18C10.1819 18 11.3522 17.7672 12.4442 17.3149C13.5361 16.8626 14.5282 16.1997 15.364 15.364C16.1997 14.5282 16.8626 13.5361 17.3149 12.4442C17.7672 11.3522 18 10.1819 18 9C18 7.8181 17.7672 6.64778 17.3149 5.55585C16.8626 4.46392 16.1997 3.47177 15.364 2.63604C14.5282 1.80031 13.5361 1.13738 12.4442 0.685084C11.3522 0.232792 10.1819 -1.76116e-08 9 0C6.61305 3.55683e-08 4.32387 0.948211 2.63604 2.63604C0.948212 4.32387 0 6.61305 0 9C0 11.3869 0.948212 13.6761 2.63604 15.364C4.32387 17.0518 6.61305 18 9 18ZM8.768 12.64L13.768 6.64L12.232 5.36L7.932 10.519L5.707 8.293L4.293 9.707L7.293 12.707L8.067 13.481L8.768 12.64Z"
			fill="currentColor"
		/>
	</SVG>
);

export const ArrowUp = (
	<SVG
		width="18"
		height="18"
		viewBox="0 0 18 18"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Rect
			x="18"
			y="18"
			width="18"
			height="18"
			rx="2"
			transform="rotate(-180 18 18)"
			fill="#E0E6F0"
		/>
		<Path
			d="M13.5 6.75L9 11.25L4.5 6.75"
			stroke="#061236"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</SVG>
);

export const DotsY = (
	<SVG
		width="4"
		height="13"
		viewBox="0 0 4 13"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M2.0002 12.8C2.99431 12.8 3.8002 11.9941 3.8002 11C3.8002 10.0059 2.99431 9.20001 2.0002 9.20001C1.00608 9.20001 0.200195 10.0059 0.200195 11C0.200195 11.9941 1.00608 12.8 2.0002 12.8Z"
			fill="currentColor"
		/>
		<Path
			d="M2.0002 8.30001C2.99431 8.30001 3.8002 7.49412 3.8002 6.50001C3.8002 5.5059 2.99431 4.70001 2.0002 4.70001C1.00608 4.70001 0.200195 5.5059 0.200195 6.50001C0.200195 7.49412 1.00608 8.30001 2.0002 8.30001Z"
			fill="currentColor"
		/>
		<Path
			d="M2.0002 3.80001C2.99431 3.80001 3.8002 2.99412 3.8002 2.00001C3.8002 1.0059 2.99431 0.200012 2.0002 0.200012C1.00608 0.200012 0.200195 1.0059 0.200195 2.00001C0.200195 2.99412 1.00608 3.80001 2.0002 3.80001Z"
			fill="currentColor"
		/>
	</SVG>
);

export const ChannelsBar = (
	<SVG
		width="98"
		height="133"
		viewBox="0 0 98 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_4021_10210)">
			<G clipPath="url(#clip0_4021_10210)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="#FFF"
				/>
				<Rect x="3.5" y="2.5" width="91" height="17" fill="#FAFAFA" />
				<Rect x="3.5" y="2.5" width="91" height="17" stroke="#E5E5E5" />
				<Rect x="3.5" y="101.5" width="91" height="27" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="101.5"
					width="91"
					height="27"
					stroke="#E5E5E5"
				/>
				<Circle cx="29" cy="115" r="9" fill="#E5E5E5" />
				<Circle cx="49" cy="115" r="9" fill="#E5E5E5" />
				<Circle cx="69" cy="115" r="9" fill="#E5E5E5" />
			</G>
			<Path
				d="M86 2.5C90.6944 2.5 94.5 6.30558 94.5 11V120C94.5 124.694 90.6944 128.5 86 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H86Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs xmlns="http://www.w3.org/2000/svg">
			<filter
				id="filter0_dd_4021_10210"
				x="0"
				y="0"
				width="98"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4021_10210"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4021_10210"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4021_10210"
					result="effect2_dropShadow_4021_10210"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4021_10210"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_4021_10210">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const CTABar = (
	<SVG
		width="98"
		height="133"
		viewBox="0 0 98 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_4021_10220)">
			<G clipPath="url(#clip0_4021_10220)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
				<Rect x="3.5" y="2.5" width="91" height="17" fill="#FAFAFA" />
				<Rect x="3.5" y="2.5" width="91" height="17" stroke="#E5E5E5" />
				<Rect x="3.5" y="101.5" width="91" height="27" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="101.5"
					width="91"
					height="27"
					stroke="#E5E5E5"
				/>
				<G filter="url(#filter1_dd_4021_10220)">
					<Circle cx="21" cy="115" r="9" fill="#D4D4D4" />
				</G>
				<Path
					d="M40 113C40 111.895 40.8954 111 42 111H84C85.1046 111 86 111.895 86 113C86 114.105 85.1046 115 84 115H42C40.8954 115 40 114.105 40 113Z"
					fill="#D4D4D4"
				/>
				<Path
					d="M40 118C40 117.448 40.4477 117 41 117H73C73.5523 117 74 117.448 74 118C74 118.552 73.5523 119 73 119H41C40.4477 119 40 118.552 40 118Z"
					fill="#E5E5E5"
				/>
			</G>
			<Path
				d="M86 2.5C90.6944 2.5 94.5 6.30558 94.5 11V120C94.5 124.694 90.6944 128.5 86 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H86Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_4021_10220"
				x="0"
				y="0"
				width="98"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4021_10220"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4021_10220"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4021_10220"
					result="effect2_dropShadow_4021_10220"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4021_10220"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_4021_10220"
				x="7"
				y="105"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4021_10220"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4021_10220"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_4021_10220"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4021_10220"
					result="effect2_dropShadow_4021_10220"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4021_10220"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_4021_10220">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const SameAsDesktop = (
	<SVG
		width="98"
		height="133"
		viewBox="0 0 98 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_4021_10200)">
			<G clipPath="url(#clip0_4021_10200)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
				<Rect x="3.5" y="2.5" width="91" height="17" fill="#FAFAFA" />
				<Rect x="3.5" y="2.5" width="91" height="17" stroke="#E5E5E5" />
				<Circle cx="75" cy="51" r="9" fill="#E5E5E5" />
				<Circle cx="75" cy="71" r="9" fill="#E5E5E5" />
				<Circle cx="75" cy="91" r="9" fill="#E5E5E5" />
				<G filter="url(#filter1_dd_4021_10200)">
					<Circle cx="75" cy="111" r="9" fill="#D4D4D4" />
				</G>
			</G>
			<Path
				d="M86 2.5C90.6944 2.5 94.5 6.30558 94.5 11V120C94.5 124.694 90.6944 128.5 86 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H86Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_4021_10200"
				x="0"
				y="0"
				width="98"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4021_10200"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4021_10200"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4021_10200"
					result="effect2_dropShadow_4021_10200"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4021_10200"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_4021_10200"
				x="61"
				y="101"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4021_10200"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4021_10200"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_4021_10200"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4021_10200"
					result="effect2_dropShadow_4021_10200"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4021_10200"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_4021_10200">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const SimpleView = (
	<SVG
		width="168"
		height="133"
		viewBox="0 0 168 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_simple_view)">
			<G clipPath="url(#clip0_simple_view)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="#FFF"
				/>
				<Rect x="3.5" y="2.5" width="161" height="17" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="2.5"
					width="161"
					height="17"
					stroke="#E5E5E5"
				/>
				<Circle cx="133.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="143.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="153.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="145" cy="51" r="9" fill="#E5E5E5" />
				<Circle cx="145" cy="71" r="9" fill="#E5E5E5" />
				<Circle cx="145" cy="91" r="9" fill="#E5E5E5" />
				<G filter="url(#filter1_dd_simple_view)">
					<Circle cx="145" cy="111" r="9" fill="#D4D4D4" />
				</G>
			</G>
			<Path
				d="M156 2.5C160.694 2.5 164.5 6.30558 164.5 11V120C164.5 124.694 160.694 128.5 156 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H156Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_simple_view"
				x="0"
				y="0"
				width="168"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_simple_view"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_simple_view"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_simple_view"
					result="effect2_dropShadow_simple_view"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_simple_view"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_simple_view"
				x="131"
				y="101"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_simple_view"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_simple_view"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_simple_view"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_simple_view"
					result="effect2_dropShadow_simple_view"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_simple_view"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_simple_view">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const SimpleLabel = (
	<SVG
		xmlns="http://www.w3.org/2000/svg"
		width="174"
		height="133"
		fill="none"
		viewBox="0 0 174 133"
	>
		<G filter="url(#filter0_dd_5824_16313)">
			<G clipPath="url(#clip0_5824_16313)">
				<Path
					fill="#fff"
					d="M4 11a8 8 0 0 1 8-8h149.333a8 8 0 0 1 8 8v109a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z"
				/>
				<Path fill="#fafafa" d="M3.5 2.5h166.333v17H3.5z" />
				<Path stroke="#e5e5e5" d="M3.5 2.5h166.333v17H3.5z" />
				<Circle cx="138.833" cy="11" r="2.5" fill="#a3a3a3" />
				<Circle cx="148.833" cy="11" r="2.5" fill="#a3a3a3" />
				<Circle cx="158.833" cy="11" r="2.5" fill="#a3a3a3" />
				<G filter="url(#filter1_dd_5824_16313)">
					<Path
						fill="#fff"
						d="M96.333 109a4 4 0 0 1 4-4h33a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-33a4 4 0 0 1-4-4z"
						shapeRendering="crispEdges"
					/>
					<Path
						stroke="#e5e5e5"
						d="M133.333 104.5a4.5 4.5 0 0 1 4.5 4.5v4a4.5 4.5 0 0 1-4.5 4.5h-33a4.5 4.5 0 0 1-4.5-4.5v-4a4.5 4.5 0 0 1 4.5-4.5z"
						shapeRendering="crispEdges"
					/>
					<Path
						fill="#f5f5f5"
						d="M100.333 111a2 2 0 0 1 2-2h29a2 2 0 1 1 0 4h-29a2 2 0 0 1-2-2"
					/>
				</G>
				<Circle cx="150.333" cy="111" r="9" fill="#d4d4d4" />
			</G>
			<Path
				stroke="#e5e5e5"
				d="M161.333 2.5a8.5 8.5 0 0 1 8.5 8.5v109a8.5 8.5 0 0 1-8.5 8.5H12a8.5 8.5 0 0 1-8.5-8.5V11A8.5 8.5 0 0 1 12 2.5z"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_5824_16313"
				width="173.333"
				height="133"
				x="0"
				y="0"
				colorInterpolationFilters="sRGB"
				filterUnits="userSpaceOnUse"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					result="hardAlpha"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
				/>
				<feMorphology
					in="SourceAlpha"
					radius="1"
					result="effect1_dropShadow_5824_16313"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
				<feBlend
					in2="BackgroundImageFix"
					result="effect1_dropShadow_5824_16313"
				/>
				<feColorMatrix
					in="SourceAlpha"
					result="hardAlpha"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
				<feBlend
					in2="effect1_dropShadow_5824_16313"
					result="effect2_dropShadow_5824_16313"
				/>
				<feBlend
					in="SourceGraphic"
					in2="effect2_dropShadow_5824_16313"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_5824_16313"
				width="49"
				height="20"
				x="92.333"
				y="102"
				colorInterpolationFilters="sRGB"
				filterUnits="userSpaceOnUse"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					result="hardAlpha"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
				/>
				<feMorphology
					in="SourceAlpha"
					radius="1"
					result="effect1_dropShadow_5824_16313"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
				<feBlend
					in2="BackgroundImageFix"
					result="effect1_dropShadow_5824_16313"
				/>
				<feColorMatrix
					in="SourceAlpha"
					result="hardAlpha"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
				<feBlend
					in2="effect1_dropShadow_5824_16313"
					result="effect2_dropShadow_5824_16313"
				/>
				<feBlend
					in="SourceGraphic"
					in2="effect2_dropShadow_5824_16313"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_5824_16313">
				<path
					fill="#fff"
					d="M4 11a8 8 0 0 1 8-8h149.333a8 8 0 0 1 8 8v109a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const NarrowCard = (
	<SVG
		width="168"
		height="133"
		viewBox="0 0 168 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_simple_label)">
			<G clipPath="url(#clip0_simple_label)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
				<Rect x="3.5" y="2.5" width="161" height="17" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="2.5"
					width="161"
					height="17"
					stroke="#E5E5E5"
				/>
				<Circle cx="133.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="143.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="153.5" cy="11" r="2.5" fill="#A3A3A3" />
				<G filter="url(#filter1_dd_simple_label)">
					<Path
						d="M85 107C85 102.582 88.5817 99 93 99H150C154.418 99 158 102.582 158 107V114C158 118.418 154.418 122 150 122H93C88.5817 122 85 118.418 85 114V107Z"
						fill="white"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M150 98.5C154.694 98.5 158.5 102.306 158.5 107V114C158.5 118.694 154.694 122.5 150 122.5H93C88.3056 122.5 84.5 118.694 84.5 114V107C84.5 102.306 88.3056 98.5 93 98.5H150Z"
						stroke="#E5E5E5"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M89 107.5C89 106.395 89.8954 105.5 91 105.5H132C133.105 105.5 134 106.395 134 107.5C134 108.605 133.105 109.5 132 109.5H91C89.8954 109.5 89 108.605 89 107.5Z"
						fill="#F5F5F5"
					/>
					<Path
						d="M89 113.5C89 112.395 89.8954 111.5 91 111.5H108C109.105 111.5 110 112.395 110 113.5C110 114.605 109.105 115.5 108 115.5H91C89.8954 115.5 89 114.605 89 113.5Z"
						fill="#F5F5F5"
					/>
					<Circle cx="145" cy="110.5" r="9" fill="#D4D4D4" />
				</G>
			</G>
			<Path
				d="M156 2.5C160.694 2.5 164.5 6.30558 164.5 11V120C164.5 124.694 160.694 128.5 156 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H156Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_simple_label"
				x="0"
				y="0"
				width="168"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_simple_label"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_simple_label"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_simple_label"
					result="effect2_dropShadow_simple_label"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_simple_label"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_simple_label"
				x="81"
				y="96"
				width="81"
				height="31"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_simple_label"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_simple_label"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_simple_label"
					result="effect2_dropShadow_simple_label"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_simple_label"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_simple_label">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);
export const GreetingNoneOption = (
	<SVG
		width="168"
		height="133"
		viewBox="0 0 168 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_simple_label)">
			<G clipPath="url(#clip0_simple_label)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
				<Rect x="3.5" y="2.5" width="161" height="17" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="2.5"
					width="161"
					height="17"
					stroke="#E5E5E5"
				/>
				<Circle cx="133.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="143.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="153.5" cy="11" r="2.5" fill="#A3A3A3" />
			</G>
			<Path
				d="M156 2.5C160.694 2.5 164.5 6.30558 164.5 11V120C164.5 124.694 160.694 128.5 156 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H156Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_simple_label"
				x="0"
				y="0"
				width="168"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_simple_label"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_simple_label"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_simple_label"
					result="effect2_dropShadow_simple_label"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_simple_label"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_simple_label"
				x="81"
				y="96"
				width="81"
				height="31"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_simple_label"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_simple_label"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_simple_label"
					result="effect2_dropShadow_simple_label"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_simple_label"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_simple_label">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const VerticalCard = (
	<SVG
		width="168"
		height="133"
		viewBox="0 0 168 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_vertical_card)">
			<G clipPath="url(#clip0_vertical_card)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
					fillOpacity="0.05"
					shapeRendering="crispEdges"
				/>
				<Rect x="3.5" y="2.5" width="161" height="17" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="2.5"
					width="161"
					height="17"
					stroke="#E5E5E5"
				/>
				<Circle cx="133.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="143.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="153.5" cy="11" r="2.5" fill="#A3A3A3" />
				<G filter="url(#filter1_dd_vertical_card)">
					<Path
						d="M93 40C93 35.5817 96.5817 32 101 32H128C132.418 32 136 35.5817 136 40V94C136 98.4183 132.418 102 128 102H101C96.5817 102 93 98.4183 93 94V40Z"
						fill="white"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M128 31.5C132.694 31.5 136.5 35.3056 136.5 40V94C136.5 98.6944 132.694 102.5 128 102.5H101C96.3056 102.5 92.5 98.6944 92.5 94V40C92.5 35.3056 96.3056 31.5 101 31.5H128Z"
						stroke="#E5E5E5"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M97 40C97 37.7909 98.7909 36 101 36H128C130.209 36 132 37.7909 132 40V68C132 70.2091 130.209 72 128 72H101C98.7909 72 97 70.2091 97 68V40Z"
						fill="#E5E5E5"
					/>
					<Path
						d="M99.5 80C99.5 78.8954 100.395 78 101.5 78H127.5C128.605 78 129.5 78.8954 129.5 80C129.5 81.1046 128.605 82 127.5 82H101.5C100.395 82 99.5 81.1046 99.5 80Z"
						fill="#D4D4D4"
					/>
					<Path
						d="M97 90C97 88.8954 97.8954 88 99 88H130C131.105 88 132 88.8954 132 90C132 91.1046 131.105 92 130 92H99C97.8954 92 97 91.1046 97 90Z"
						fill="#F5F5F5"
					/>
					<Path
						d="M104 96C104 94.8954 104.895 94 106 94H123C124.105 94 125 94.8954 125 96C125 97.1046 124.105 98 123 98H106C104.895 98 104 97.1046 104 96Z"
						fill="#F5F5F5"
					/>
				</G>
				<G filter="url(#filter2_dd_vertical_card)">
					<Circle cx="145" cy="111" r="9" fill="#D4D4D4" />
				</G>
			</G>
			<Path
				d="M156 2.5C160.694 2.5 164.5 6.30558 164.5 11V120C164.5 124.694 160.694 128.5 156 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H156Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_vertical_card"
				x="0"
				y="0"
				width="168"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_vertical_card"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_vertical_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_vertical_card"
					result="effect2_dropShadow_vertical_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_vertical_card"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_vertical_card"
				x="89"
				y="29"
				width="51"
				height="78"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_vertical_card"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_vertical_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_vertical_card"
					result="effect2_dropShadow_vertical_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_vertical_card"
					result="shape"
				/>
			</filter>
			<filter
				id="filter2_dd_vertical_card"
				x="131"
				y="101"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_vertical_card"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_vertical_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_vertical_card"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_vertical_card"
					result="effect2_dropShadow_vertical_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_vertical_card"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_vertical_card">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const HorizontalCard = (
	<SVG
		width="168"
		height="133"
		viewBox="0 0 168 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_horizontal_card)">
			<G clipPath="url(#clip0_horizontal_card)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
					shapeRendering="crispEdges"
				/>
				<Rect x="3.5" y="2.5" width="161" height="17" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="2.5"
					width="161"
					height="17"
					stroke="#E5E5E5"
				/>
				<Circle cx="133.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="143.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="153.5" cy="11" r="2.5" fill="#A3A3A3" />
				<G filter="url(#filter1_dd_horizontal_card)">
					<Path
						d="M66 67C66 62.5817 69.5817 59 74 59H128C132.418 59 136 62.5817 136 67V94C136 98.4183 132.418 102 128 102H74C69.5817 102 66 98.4183 66 94V67Z"
						fill="white"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M128 58.5C132.694 58.5 136.5 62.3056 136.5 67V94C136.5 98.6944 132.694 102.5 128 102.5H74C69.3056 102.5 65.5 98.6944 65.5 94V67L65.5107 66.5625C65.7384 62.0714 69.4523 58.5 74 58.5H128Z"
						stroke="#E5E5E5"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M72 73C72 69.6863 74.6863 67 78 67H89C92.3137 67 95 69.6863 95 73V88C95 91.3137 92.3137 94 89 94H78C74.6863 94 72 91.3137 72 88V73Z"
						fill="#E5E5E5"
					/>
					<Path
						d="M101 72.5C101 71.3954 101.895 70.5 103 70.5H129C130.104 70.5 131 71.3954 131 72.5C131 73.6046 130.104 74.5 129 74.5H103C101.895 74.5 101 73.6046 101 72.5Z"
						fill="#D4D4D4"
					/>
					<Path
						d="M101 82.5C101 81.3954 101.895 80.5 103 80.5H128C129.105 80.5 130 81.3954 130 82.5C130 83.6046 129.105 84.5 128 84.5H103C101.895 84.5 101 83.6046 101 82.5Z"
						fill="#F5F5F5"
					/>
					<Path
						d="M101 88.5C101 87.3954 101.895 86.5 103 86.5H120C121.105 86.5 122 87.3954 122 88.5C122 89.6046 121.105 90.5 120 90.5H103C101.895 90.5 101 89.6046 101 88.5Z"
						fill="#F5F5F5"
					/>
				</G>
				<G filter="url(#filter2_dd_horizontal_card)">
					<Circle cx="145" cy="111" r="9" fill="#D4D4D4" />
				</G>
			</G>
			<Path
				d="M156 2.5C160.694 2.5 164.5 6.30558 164.5 11V120C164.5 124.694 160.694 128.5 156 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H156Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_horizontal_card"
				x="0"
				y="0"
				width="168"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_horizontal_card"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_horizontal_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_horizontal_card"
					result="effect2_dropShadow_horizontal_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_horizontal_card"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_horizontal_card"
				x="62"
				y="56"
				width="78"
				height="51"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_horizontal_card"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_horizontal_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_horizontal_card"
					result="effect2_dropShadow_horizontal_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_horizontal_card"
					result="shape"
				/>
			</filter>
			<filter
				id="filter2_dd_horizontal_card"
				x="131"
				y="101"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_horizontal_card"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_horizontal_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_horizontal_card"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_horizontal_card"
					result="effect2_dropShadow_horizontal_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_horizontal_card"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_horizontal_card">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const CircleCard = (
	<SVG
		width="168"
		height="133"
		viewBox="0 0 168 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<G filter="url(#filter0_dd_circle_card)">
			<G clipPath="url(#clip0_circle_card)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
				<Rect x="3.5" y="2.5" width="161" height="17" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="2.5"
					width="161"
					height="17"
					stroke="#E5E5E5"
				/>
				<Circle cx="133.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="143.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="153.5" cy="11" r="2.5" fill="#A3A3A3" />
				<G filter="url(#filter1_dd_circle_card)">
					<Path
						d="M85 79.5C85 63.7599 97.7599 51 113.5 51C129.24 51 142 63.7599 142 79.5C142 95.2401 129.24 108 113.5 108C97.7599 108 85 95.2401 85 79.5Z"
						fill="white"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M113.5 50.5C129.516 50.5 142.5 63.4837 142.5 79.5C142.5 95.5163 129.516 108.5 113.5 108.5C97.4837 108.5 84.5 95.5163 84.5 79.5C84.5 63.4837 97.4837 50.5 113.5 50.5Z"
						stroke="#E5E5E5"
						shapeRendering="crispEdges"
					/>
					<Path
						d="M98.5 71.5C98.5 70.3954 99.3955 69.5 100.5 69.5H126.5C127.605 69.5 128.5 70.3954 128.5 71.5C128.5 72.6046 127.605 73.5 126.5 73.5H100.5C99.3955 73.5 98.5 72.6046 98.5 71.5Z"
						fill="#D4D4D4"
					/>
					<Path
						d="M92.5001 81.5C92.5001 80.3954 93.3955 79.5 94.5001 79.5H132.5C133.605 79.5 134.5 80.3954 134.5 81.5C134.5 82.6046 133.605 83.5 132.5 83.5H94.5001C93.3955 83.5 92.5001 82.6046 92.5001 81.5Z"
						fill="#F5F5F5"
					/>
					<Path
						d="M103 87.5C103 86.3954 103.895 85.5 105 85.5H122C123.105 85.5 124 86.3954 124 87.5C124 88.6046 123.105 89.5 122 89.5H105C103.895 89.5 103 88.6046 103 87.5Z"
						fill="#F5F5F5"
					/>
				</G>
				<G filter="url(#filter2_dd_circle_card)">
					<Circle cx="145" cy="111" r="9" fill="#D4D4D4" />
				</G>
			</G>
			<Path
				d="M156 2.5C160.694 2.5 164.5 6.30558 164.5 11V120C164.5 124.694 160.694 128.5 156 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H156Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_circle_card"
				x="0"
				y="0"
				width="168"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_circle_card"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_circle_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_circle_card"
					result="effect2_dropShadow_circle_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_circle_card"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_circle_card"
				x="81"
				y="48"
				width="65"
				height="65"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_circle_card"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_circle_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_circle_card"
					result="effect2_dropShadow_circle_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_circle_card"
					result="shape"
				/>
			</filter>
			<filter
				id="filter2_dd_circle_card"
				x="131"
				y="101"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_circle_card"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_circle_card"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_circle_card"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_circle_card"
					result="effect2_dropShadow_circle_card"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_circle_card"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_circle_card">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const ChatView = (
	<SVG
		xmlns="http://www.w3.org/2000/svg"
		width="168"
		height="133"
		viewBox="0 0 168 133"
		fill="none"
	>
		<G filter="url(#filter0_dd_4724_11831)">
			<G clipPath="url(#clip0_4724_11831)">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
				<Rect x="3.5" y="2.5" width="161" height="17" fill="#FAFAFA" />
				<Rect
					x="3.5"
					y="2.5"
					width="161"
					height="17"
					stroke="#E5E5E5"
				/>
				<Circle cx="133.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="143.5" cy="11" r="2.5" fill="#A3A3A3" />
				<Circle cx="153.5" cy="11" r="2.5" fill="#A3A3A3" />
				<G filter="url(#filter1_dd_4724_11831)">
					<G clipPath="url(#clip1_4724_11831)">
						<Path
							d="M95 35C95 30.5817 98.5817 27 103 27H148C152.418 27 156 30.5817 156 35V91C156 95.4183 152.418 99 148 99H103C98.5817 99 95 95.4183 95 91V35Z"
							fill="white"
						/>
						<Path
							d="M95 35C95 30.5817 98.5817 27 103 27H148C152.418 27 156 30.5817 156 35V39H95V35Z"
							fill="#F5F5F5"
						/>
						<Path
							d="M99 45C99 43.8954 99.8954 43 101 43H121.461C122.566 43 123.461 43.8954 123.461 45C123.461 46.1046 122.566 47 121.461 47H101C99.8954 47 99 46.1046 99 45Z"
							fill="#D4D4D4"
						/>
						<Path
							d="M117.754 51C117.754 49.8954 118.649 49 119.754 49H150C151.104 49 152 49.8954 152 51C152 52.1046 151.104 53 150 53H119.754C118.649 53 117.754 52.1046 117.754 51Z"
							fill="#F5F5F5"
						/>
						<Path
							d="M99 56.8612C99 55.7566 99.8954 54.8612 101 54.8612H121.196C122.3 54.8612 123.196 55.7566 123.196 56.8612C123.196 57.9658 122.3 58.8612 121.196 58.8612H101C99.8954 58.8612 99 57.9658 99 56.8612Z"
							fill="#D4D4D4"
						/>
						<Path
							d="M134.877 63C134.877 61.8954 135.772 61 136.877 61H150C151.104 61 152 61.8954 152 63C152 64.1046 151.104 65 150 65H136.877C135.772 65 134.877 64.1046 134.877 63Z"
							fill="#F5F5F5"
						/>
						<G filter="url(#filter2_d_4724_11831)">
							<Path
								d="M99 84.0308C99 81.8216 100.791 80.0308 103 80.0308H148C150.209 80.0308 152 81.8216 152 84.0308V85C152 87.2091 150.209 89 148 89H103C100.791 89 99 87.2091 99 85V84.0308Z"
								fill="white"
								shapeRendering="crispEdges"
							/>
							<Path
								d="M148 79.5308C150.485 79.5308 152.5 81.5455 152.5 84.0308V84.9995C152.5 87.4848 150.485 89.4995 148 89.4995H103C100.515 89.4995 98.5 87.4848 98.5 84.9995V84.0308C98.5 81.5455 100.515 79.5308 103 79.5308H148Z"
								stroke="#E5E5E5"
								shapeRendering="crispEdges"
							/>
							<G clipPath="url(#clip2_4724_11831)">
								<Path
									d="M143 84.5154C143 82.5824 144.567 81.0154 146.5 81.0154C148.433 81.0154 150 82.5824 150 84.5154C150 86.4484 148.433 88.0154 146.5 88.0154C144.567 88.0154 143 86.4484 143 84.5154Z"
									fill="#F5F5F5"
								/>
								<Path
									d="M146.377 83.0253C146.441 83.0124 146.508 83.0126 146.572 83.0253C146.588 83.0284 146.603 83.0344 146.618 83.0389C146.634 83.0437 146.65 83.0472 146.666 83.0536C146.687 83.0623 146.706 83.0745 146.725 83.0858C146.734 83.0906 146.743 83.0933 146.751 83.0985C146.779 83.1172 146.805 83.1391 146.829 83.163L147.805 84.1385C147.999 84.3338 148 84.6504 147.805 84.8456C147.609 85.0406 147.293 85.0404 147.098 84.8456L146.975 84.7235V85.4677C146.975 85.7435 146.751 85.9676 146.475 85.9677C146.199 85.9677 145.976 85.7436 145.975 85.4677V84.7235L145.853 84.8456C145.658 85.0407 145.342 85.0404 145.146 84.8456C144.951 84.6503 144.951 84.3338 145.146 84.1385L146.122 83.163C146.187 83.0979 146.266 83.0558 146.348 83.0341C146.358 83.0316 146.367 83.0272 146.377 83.0253Z"
									fill="#737373"
								/>
							</G>
						</G>
						<Path
							d="M95 93H156C156 96.3137 153.314 99 150 99H101C97.6863 99 95 96.3137 95 93Z"
							fill="#F5F5F5"
						/>
					</G>
					<Path
						d="M148 26.5C152.694 26.5 156.5 30.3056 156.5 35V91C156.5 95.6944 152.694 99.5 148 99.5H103C98.3056 99.5 94.5 95.6944 94.5 91V35C94.5 30.3056 98.3056 26.5 103 26.5H148Z"
						stroke="#E5E5E5"
					/>
				</G>
				<G filter="url(#filter3_dd_4724_11831)">
					<Circle cx="147" cy="112" r="9" fill="#D4D4D4" />
				</G>
			</G>
			<Path
				d="M156 2.5C160.694 2.5 164.5 6.30558 164.5 11V120C164.5 124.694 160.694 128.5 156 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H156Z"
				stroke="#E5E5E5"
			/>
		</G>
		<defs>
			<filter
				id="filter0_dd_4724_11831"
				x="0"
				y="0"
				width="168"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4724_11831"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11831"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4724_11831"
					result="effect2_dropShadow_4724_11831"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4724_11831"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_4724_11831"
				x="91"
				y="24"
				width="69"
				height="80"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4724_11831"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11831"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4724_11831"
					result="effect2_dropShadow_4724_11831"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4724_11831"
					result="shape"
				/>
			</filter>
			<filter
				id="filter2_d_4724_11831"
				x="96"
				y="78.0308"
				width="59"
				height="14.9692"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11831"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect1_dropShadow_4724_11831"
					result="shape"
				/>
			</filter>
			<filter
				id="filter3_dd_4724_11831"
				x="133"
				y="102"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4724_11831"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11831"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_4724_11831"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4724_11831"
					result="effect2_dropShadow_4724_11831"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4724_11831"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_4724_11831">
				<Path
					d="M4 11C4 6.58172 7.58172 3 12 3H156C160.418 3 164 6.58172 164 11V120C164 124.418 160.418 128 156 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
			<clipPath id="clip1_4724_11831">
				<Path
					d="M95 35C95 30.5817 98.5817 27 103 27H148C152.418 27 156 30.5817 156 35V91C156 95.4183 152.418 99 148 99H103C98.5817 99 95 95.4183 95 91V35Z"
					fill="white"
				/>
			</clipPath>
			<clipPath id="clip2_4724_11831">
				<Rect
					width="49"
					height="6.96923"
					fill="white"
					transform="translate(101 81.0308)"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const ChatViewMobile = (
	<SVG
		width="98"
		height="133"
		viewBox="0 0 98 133"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<g filter="url(#filter0_dd_4724_11895)">
			<g clipPath="url(#clip0_4724_11895)">
				<path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
				<rect x="3.5" y="2.5" width="91" height="17" fill="#FAFAFA" />
				<rect x="3.5" y="2.5" width="91" height="17" stroke="#E5E5E5" />
				<g filter="url(#filter1_dd_4724_11895)">
					<g clipPath="url(#clip1_4724_11895)">
						<path
							d="M25 35C25 30.5817 28.5817 27 33 27H78C82.4183 27 86 30.5817 86 35V91C86 95.4183 82.4183 99 78 99H33C28.5817 99 25 95.4183 25 91V35Z"
							fill="white"
						/>
						<path
							d="M25 35C25 30.5817 28.5817 27 33 27H78C82.4183 27 86 30.5817 86 35V39H25V35Z"
							fill="#F5F5F5"
						/>
						<path
							d="M29 45C29 43.8954 29.8954 43 31 43H51.4615C52.566 43 53.4615 43.8954 53.4615 45C53.4615 46.1046 52.566 47 51.4615 47H31C29.8954 47 29 46.1046 29 45Z"
							fill="#D4D4D4"
						/>
						<path
							d="M47.7538 51C47.7538 49.8954 48.6493 49 49.7538 49H79.9999C81.1045 49 81.9999 49.8954 81.9999 51C81.9999 52.1046 81.1045 53 79.9999 53H49.7538C48.6493 53 47.7538 52.1046 47.7538 51Z"
							fill="#F5F5F5"
						/>
						<path
							d="M29 56.8613C29 55.7568 29.8954 54.8613 31 54.8613H51.1956C52.3002 54.8613 53.1956 55.7568 53.1956 56.8613C53.1956 57.9659 52.3002 58.8613 51.1956 58.8613H31C29.8954 58.8613 29 57.9659 29 56.8613Z"
							fill="#D4D4D4"
						/>
						<path
							d="M64.8767 63C64.8767 61.8954 65.7721 61 66.8767 61H79.9997C81.1043 61 81.9997 61.8954 81.9997 63C81.9997 64.1046 81.1043 65 79.9997 65H66.8767C65.7721 65 64.8767 64.1046 64.8767 63Z"
							fill="#F5F5F5"
						/>
						<g filter="url(#filter2_d_4724_11895)">
							<path
								d="M29 84.0308C29 81.8216 30.7909 80.0308 33 80.0308H78C80.2091 80.0308 82 81.8216 82 84.0308V85C82 87.2091 80.2091 89 78 89H33C30.7909 89 29 87.2091 29 85V84.0308Z"
								fill="white"
								shapeRendering="crispEdges"
							/>
							<path
								d="M78 79.5308C80.4853 79.5308 82.5 81.5455 82.5 84.0308V84.9995C82.5 87.4848 80.4853 89.4995 78 89.4995H33C30.5147 89.4995 28.5 87.4848 28.5 84.9995V84.0308C28.5 81.5455 30.5147 79.5308 33 79.5308H78Z"
								stroke="#E5E5E5"
								shapeRendering="crispEdges"
							/>
							<g clipPath="url(#clip2_4724_11895)">
								<path
									d="M73 84.5154C73 82.5824 74.567 81.0154 76.5 81.0154C78.433 81.0154 80 82.5824 80 84.5154C80 86.4484 78.433 88.0154 76.5 88.0154C74.567 88.0154 73 86.4484 73 84.5154Z"
									fill="#F5F5F5"
								/>
								<path
									d="M76.3768 83.0251C76.4412 83.0123 76.5077 83.0125 76.5721 83.0251C76.5879 83.0282 76.6028 83.0343 76.618 83.0388C76.634 83.0436 76.6504 83.0471 76.6659 83.0535C76.6869 83.0621 76.706 83.0743 76.7254 83.0857C76.7336 83.0904 76.7429 83.0932 76.7508 83.0984C76.7791 83.1171 76.8051 83.1389 76.8289 83.1628L77.8045 84.1384C77.9994 84.3337 77.9997 84.6503 77.8045 84.8455C77.6094 85.0405 77.2928 85.0403 77.0975 84.8455L76.9754 84.7234V85.4675C76.9752 85.7434 76.7513 85.9674 76.4754 85.9675C76.1994 85.9675 75.9757 85.7435 75.9754 85.4675V84.7234L75.8534 84.8455C75.6582 85.0405 75.3416 85.0403 75.1463 84.8455C74.9512 84.6502 74.9511 84.3337 75.1463 84.1384L76.1219 83.1628C76.1869 83.0978 76.2655 83.0556 76.3485 83.0339C76.358 83.0314 76.3671 83.0271 76.3768 83.0251Z"
									fill="#737373"
								/>
							</g>
						</g>
						<path
							d="M25 93H86C86 96.3137 83.3137 99 80 99H31C27.6863 99 25 96.3137 25 93Z"
							fill="#F5F5F5"
						/>
					</g>
					<path
						d="M78 26.5C82.6944 26.5 86.5 30.3056 86.5 35V91C86.5 95.6944 82.6944 99.5 78 99.5H33C28.3056 99.5 24.5 95.6944 24.5 91V35C24.5 30.3056 28.3056 26.5 33 26.5H78Z"
						stroke="#E5E5E5"
					/>
				</g>
				<g filter="url(#filter3_dd_4724_11895)">
					<circle cx="77" cy="112" r="9" fill="#D4D4D4" />
				</g>
			</g>
			<path
				d="M86 2.5C90.6944 2.5 94.5 6.30558 94.5 11V120C94.5 124.694 90.6944 128.5 86 128.5H12C7.30558 128.5 3.5 124.694 3.5 120V11C3.5 6.30558 7.30558 2.5 12 2.5H86Z"
				stroke="#E5E5E5"
			/>
		</g>
		<defs>
			<filter
				id="filter0_dd_4724_11895"
				x="0"
				y="0"
				width="98"
				height="133"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4724_11895"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11895"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4724_11895"
					result="effect2_dropShadow_4724_11895"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4724_11895"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_dd_4724_11895"
				x="21"
				y="24"
				width="69"
				height="80"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4724_11895"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11895"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4724_11895"
					result="effect2_dropShadow_4724_11895"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4724_11895"
					result="shape"
				/>
			</filter>
			<filter
				id="filter2_d_4724_11895"
				x="26"
				y="78.0308"
				width="59"
				height="14.9692"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11895"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect1_dropShadow_4724_11895"
					result="shape"
				/>
			</filter>
			<filter
				id="filter3_dd_4724_11895"
				x="63"
				y="102"
				width="28"
				height="28"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="2"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4724_11895"
				/>
				<feOffset dy="2" />
				<feGaussianBlur stdDeviation="2" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4724_11895"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect2_dropShadow_4724_11895"
				/>
				<feOffset dy="4" />
				<feGaussianBlur stdDeviation="3" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4724_11895"
					result="effect2_dropShadow_4724_11895"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4724_11895"
					result="shape"
				/>
			</filter>
			<clipPath id="clip0_4724_11895">
				<path
					d="M4 11C4 6.58172 7.58172 3 12 3H86C90.4183 3 94 6.58172 94 11V120C94 124.418 90.4183 128 86 128H12C7.58172 128 4 124.418 4 120V11Z"
					fill="white"
				/>
			</clipPath>
			<clipPath id="clip1_4724_11895">
				<path
					d="M25 35C25 30.5817 28.5817 27 33 27H78C82.4183 27 86 30.5817 86 35V91C86 95.4183 82.4183 99 78 99H33C28.5817 99 25 95.4183 25 91V35Z"
					fill="white"
				/>
			</clipPath>
			<clipPath id="clip2_4724_11895">
				<rect
					width="49"
					height="6.96923"
					fill="white"
					transform="translate(31 81.0308)"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const FakeImage = (
	<SVG
		width="280"
		height="143"
		viewBox="0 0 280 143"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<Path
			d="M0 8C0 3.58173 3.58172 0 8 0H272C276.418 0 280 3.58172 280 8V135C280 139.418 276.418 143 272 143H8C3.58172 143 0 139.418 0 135V8Z"
			fill="#F5F5F5"
		/>
		<Circle cx="29" cy="29" r="19" fill="#E5E5E5" />
		<Path
			d="M56.2827 79L10 133H270V94L211.466 48L117.539 113L56.2827 79Z"
			fill="#E5E5E5"
		/>
	</SVG>
);

export const GreetingTemplateIcon = (
	<SVG
		xmlns="http://www.w3.org/2000/svg"
		width="166"
		height="131"
		viewBox="0 0 166 131"
		fill="none"
	>
		<G filter="url(#filter0_dd_4772_12107)">
			<G clipPath="url(#clip0_4772_12107)">
				<Path
					d="M3 9.99988C3 5.5816 6.58172 1.99988 11 1.99988H88.4158C91.2928 1.99988 93.9483 3.54474 95.3703 6.04579L98.6017 11.7293C100.024 14.2303 102.679 15.7752 105.556 15.7752H155C159.418 15.7752 163 19.3569 163 23.7752V119C163 123.418 159.418 127 155 127H11C6.58172 127 3 123.418 3 119V9.99988Z"
					fill="url(#paint0_linear_4772_12107)"
				/>
				<G filter="url(#filter1_d_4772_12107)">
					<Path
						d="M2.99994 40.9999C2.99994 36.5816 6.58166 32.9999 10.9999 32.9999H155C159.418 32.9999 163 36.5816 163 40.9999V119C163 123.418 159.418 127 155 127H10.9999C6.58166 127 2.99994 123.418 2.99994 119V40.9999Z"
						fill="url(#paint1_linear_4772_12107)"
					/>
				</G>
			</G>
		</G>
		<defs>
			<filter
				id="filter0_dd_4772_12107"
				x="0"
				y="0"
				width="166"
				height="131"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="1"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4772_12107"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4772_12107"
				/>
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feOffset dy="1" />
				<feGaussianBlur stdDeviation="1.5" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
				/>
				<feBlend
					mode="normal"
					in2="effect1_dropShadow_4772_12107"
					result="effect2_dropShadow_4772_12107"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect2_dropShadow_4772_12107"
					result="shape"
				/>
			</filter>
			<filter
				id="filter1_d_4772_12107"
				x="-35.0001"
				y="19.9999"
				width="236"
				height="170"
				filterUnits="userSpaceOnUse"
				colorInterpolationFilters="sRGB"
			>
				<feFlood floodOpacity="0" result="BackgroundImageFix" />
				<feColorMatrix
					in="SourceAlpha"
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
					result="hardAlpha"
				/>
				<feMorphology
					radius="12"
					operator="erode"
					in="SourceAlpha"
					result="effect1_dropShadow_4772_12107"
				/>
				<feOffset dy="25" />
				<feGaussianBlur stdDeviation="25" />
				<feComposite in2="hardAlpha" operator="out" />
				<feColorMatrix
					type="matrix"
					values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
				/>
				<feBlend
					mode="normal"
					in2="BackgroundImageFix"
					result="effect1_dropShadow_4772_12107"
				/>
				<feBlend
					mode="normal"
					in="SourceGraphic"
					in2="effect1_dropShadow_4772_12107"
					result="shape"
				/>
			</filter>
			<linearGradient
				id="paint0_linear_4772_12107"
				x1="83"
				y1="1.99988"
				x2="83"
				y2="127"
				gradientUnits="userSpaceOnUse"
			>
				<stop offset="0.0865385" stopColor="#D0DEFB" />
				<stop offset="1" stopColor="#0D3A96" />
			</linearGradient>
			<linearGradient
				id="paint1_linear_4772_12107"
				x1="92.9999"
				y1="32.9999"
				x2="92.9999"
				y2="126.733"
				gradientUnits="userSpaceOnUse"
			>
				<stop stopColor="#F2F6FE" />
				<stop offset="1" stopColor="#D0DEFB" />
			</linearGradient>
			<clipPath id="clip0_4772_12107">
				<Path
					d="M3 10C3 5.58172 6.58172 2 11 2H155C159.418 2 163 5.58172 163 10V119C163 123.418 159.418 127 155 127H11C6.58172 127 3 123.418 3 119V10Z"
					fill="white"
				/>
			</clipPath>
		</defs>
	</SVG>
);

export const RobotIcon = (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="24"
		height="24"
		fill="none"
		viewBox="0 0 24 24"
	>
		<path
			fill="var(--sl-channels-icon-color, #FFF)"
			d="M21.446 13.039h-1.039v-2.928c0-1.51-1.229-2.74-2.74-2.74H12.85V4.444a.85.85 0 0 0-.85-.85H8.222a.85.85 0 0 0 0 1.7h2.928v2.078H6.333a2.743 2.743 0 0 0-2.739 2.74v2.928h-1.04a.85.85 0 0 0 0 1.7h1.04v2.929a2.74 2.74 0 0 0 2.738 2.738h11.335c1.51 0 2.74-1.229 2.74-2.738V14.74h1.04a.85.85 0 0 0 0-1.701m-3.779 5.667H6.333a1.04 1.04 0 0 1-1.039-1.038v-7.557a1.04 1.04 0 0 1 1.04-1.039h11.334a1.04 1.04 0 0 1 1.04 1.039v3.775l-.002.003.001.003v3.776a1.04 1.04 0 0 1-1.04 1.038"
		/>
		<path
			fill="var(--sl-channels-icon-color, #FFF)"
			d="M14.834 12.095a.85.85 0 0 0-.85.85v1.889a.85.85 0 0 0 1.7 0v-1.889a.85.85 0 0 0-.85-.85m-5.668 0a.85.85 0 0 0-.85.85v1.889a.85.85 0 0 0 1.7 0v-1.889a.85.85 0 0 0-.85-.85"
		/>
	</svg>
);

export const IconSwapAnimator = ({
	icons = [],
	displayTime = 3000,
	animationDuration = 500,
	duration,
	size = 24,
	style = {},
	...props
}) => {
	const resolvedDisplayTime = useMemo(
		() => Math.max(0, Number(duration ?? displayTime) || 0),
		[duration, displayTime]
	);
	const resolvedAnimationDuration = useMemo(
		() => Math.max(120, Number(animationDuration) || 0),
		[animationDuration]
	);
	const availableIcons = useDeepMemo(() => icons.filter(Boolean), [icons]);
	const iconCount = availableIcons.length;
	const canFlip = iconCount > 1;
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isFlipped, setIsFlipped] = useState(false);
	const [isTransitionDisabled, setIsTransitionDisabled] = useState(false);
	const currentIcon = availableIcons[currentIndex];
	const nextIcon = availableIcons[(currentIndex + 1) % iconCount];

	useEffect(() => {
		setCurrentIndex((prev) => {
			if (iconCount === 0) {
				return 0;
			}

			return prev % iconCount;
		});
		setIsFlipped(false);
		setIsTransitionDisabled(false);
	}, [iconCount]);

	useEffect(() => {
		if (!canFlip) {
			setIsFlipped(false);
			return;
		}

		const flipTimeout = setTimeout(() => {
			setIsTransitionDisabled(false);
			setIsFlipped(true);
		}, resolvedDisplayTime);

		const swapTimeout = setTimeout(() => {
			setCurrentIndex((prev) => (prev + 1) % iconCount);
			setIsTransitionDisabled(true);
			setIsFlipped(false);
		}, resolvedDisplayTime + resolvedAnimationDuration);

		const transitionRestoreTimeout = setTimeout(() => {
			setIsTransitionDisabled(false);
		}, resolvedDisplayTime + resolvedAnimationDuration + 16);

		return () => {
			clearTimeout(flipTimeout);
			clearTimeout(swapTimeout);
			clearTimeout(transitionRestoreTimeout);
		};
	}, [
		canFlip,
		currentIndex,
		iconCount,
		resolvedDisplayTime,
		resolvedAnimationDuration,
	]);

	if (!currentIcon) {
		return null;
	}

	return (
		<span
			style={{
				display: 'inline-block',
				position: 'relative',
				width: size,
				height: size,
				perspective: 800,
			}}
		>
			<span
				style={{
					position: 'absolute',
					inset: 0,
					transformStyle: 'preserve-3d',
					transition: isTransitionDisabled
						? 'none'
						: `transform ${resolvedAnimationDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
					transform:
						canFlip && isFlipped
							? 'rotateY(180deg)'
							: 'rotateY(0deg)',
				}}
			>
				<Icon
					icon={currentIcon}
					style={{
						...(style || {}),
						position: 'absolute',
						inset: 0,
						backfaceVisibility: 'hidden',
						WebkitBackfaceVisibility: 'hidden',
					}}
					size={size}
					{...props}
				/>
				{canFlip && (
					<Icon
						icon={nextIcon}
						style={{
							...(style || {}),
							position: 'absolute',
							inset: 0,
							transform: 'rotateY(180deg)',
							backfaceVisibility: 'hidden',
							WebkitBackfaceVisibility: 'hidden',
						}}
						size={size}
						{...props}
					/>
				)}
			</span>
		</span>
	);
};
