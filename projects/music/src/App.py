import csv
import operations
data_file=r'FinalProject\Data\Watch-historyFORMATTED11.csv'

def main():

    print("Loading data...")
    
    allData = operations.loadData(data_file)
    if allData==0:
        return

    artistSearch = ''
    startDate = ''
    endDate = ''

    lastReport=[]
    lastReportName=''

    filteredData = allData

    running = True
    
    
    #INITIAL SEARCH
    artistSearch, startDate, endDate = operations.filterMenu(artistSearch,startDate,endDate)
    filteredData = operations.applyFilters(allData,artistSearch,startDate,endDate)
    lastReport=filteredData
    lastReportName='Unformatted lines'

    while running:

        print(f'''
===================================
Records Loaded : {len(allData)}
Matches        : {len(filteredData)}

Artist Filter  : {artistSearch}
Start Date     : {startDate}
End Date       : {endDate}
===================================

1. Change Filters
2. View Results
3. Top Songs
4. Top Artists
5. Activity Report
6. Reset Filters
7. Save Report
8. Exit
''')

        choice = input(
            "Selection: "
        )

        if choice == '1':

            artistSearch, startDate, endDate = operations.filterMenu(artistSearch,startDate,endDate)

            filteredData = operations.applyFilters(
                allData,
                artistSearch,
                startDate,
                endDate
            )

            lastReport=filteredData
            lastReportName='Unformatted lines'

        elif choice == '2':

            operations.showResults(filteredData)
            input("\nPress Enter to continue:")

        elif choice == '3':

            lastReport = operations.topSongs(filteredData)
            lastReportName = 'Top Songs'
            input("\nPress Enter to continue:")

            

        elif choice == '4':

            lastReport = operations.topArtists(filteredData)
            lastReportName = 'Top Artists'
            input("\nPress Enter to continue:")

            

        elif choice == '5':

            lastReport = operations.activityReport(filteredData)
            lastReportName = 'Activity'
            input("\nPress Enter to continue:")

            

        elif choice == '6':

            artistSearch = ''
            startDate = ''
            endDate = ''

            filteredData = allData

            print("Filters reset.")

        elif choice == '7':
            if len(lastReport) == 0:
                print("No report has been generated yet.")
            else:
                operations.exportTable(lastReport,artistSearch,startDate,endDate)

                print(f"Saved: {lastReportName}")
                input("\nPress Enter to continue:")

        elif choice == '8':

            running = False

    print("Goodbye!")


if __name__ == "__main__":
    main()