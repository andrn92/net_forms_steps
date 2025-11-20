const sortDates = (dateList: { date: Date; distance: string }[]) => {
  dateList.sort((a, b) => {
    return b.date.getTime() - a.date.getTime(); //
  });
};

export default sortDates;
