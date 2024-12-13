export const Loader = () => {
  return (
    <div
      role="loader"
      className="inline-block relative w-20 h-20 text-[#7F56D9] box-border"
    >
      <div className="absolute top-[33.33px] w-[13.33px] h-[13.33px] rounded-[50%] bg-[#7F56D9] ease-loader-cubic left-2 animate-lds-ellipsis1"></div>
      <div className="absolute top-[33.33px] w-[13.33px] h-[13.33px] rounded-[50%] bg-[#7F56D9] ease-loader-cubic left-2 animate-lds-ellipsis2"></div>
      <div className="absolute top-[33.33px] w-[13.33px] h-[13.33px] rounded-[50%] bg-[#7F56D9] ease-loader-cubic left-8 animate-lds-ellipsis1"></div>
      <div className="absolute top-[33.33px] w-[13.33px] h-[13.33px] rounded-[50%] bg-[#7F56D9] ease-loader-cubic left-14 animate-lds-ellipsis3"></div>
    </div>
  );
};
