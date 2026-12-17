import csv



#adds support for long text, takes in an item along with the cell width
def fit(text, width):
    #if text length is longer than cell width, cutoff at width length, backspace 3 times to fit '...'
    if len(text) > width:
        text= text[:width - 3] + "..."
    return str(text).strip()

#selection sort:
#takes current index, compares against all items, if bigger than current index save to variable
#continue until largest number is found and swap with current index (first spot=largest number found)
#takes next index and compares against all following items,
#since the largest is in the first index behind the current one, when the loop finds the biggest number it will be the second largest
#swap second largest value to the current index (second spot=second largest number found)        
def Sort(items=[]):
    results=[]
    rows=False
    while not rows:
        rowsToPrint = input("How many rows: ")
        try:
            rowsToPrint=int(rowsToPrint)
            rows=True
        except ValueError:
            print("Please enter a valid number of rows to display...")
    #take current item - only sorts the top X rows to save processing power
    for i in range(min(rowsToPrint,len(items))):
        largestIndex = i
        
        #Check against all following items
        for j in range(i+1, len(items)):
            #if checked item (j) is larger than the current item (largestIndex), current item is updated and loops until the largest value is found
            if items[j][1] > items[largestIndex][1]:
                largestIndex = j
        #Swap indecies
        items[i], items[largestIndex] = items[largestIndex], items[i]
        results.append(items[i])
    
    print()
    return results

    

# count items in a list and associates the item with a count value (example row: [Title of The Song, Appears X Times])
# takes in a list with data: song title, artist, date and time
# index check is which row needs to be counted. I.E indexCheck=0 is counting frequency of songs while IndexCheck=2 would be songs listened to during a date.
def count(items, indexCheck, length=0):
    results=[]
    lengthTEMP=len(items)

    for rowNum in range(lengthTEMP):

        #LONG LOAD TIME USER FEEDBACK
        if rowNum % 1000 == 0 or rowNum==len(items)-1:
            print(f"\rCounting frequencies... {rowNum+1}/{lengthTEMP}", end='')

        row = items[rowNum]
        found = False

        #LOOKING FOR DATE OR SOMETHING ELSE
        if length>0:
            value = row[indexCheck][:length]
        else:
            value=row[indexCheck]
        # Normalize value to for more stable comparison
        compareValue=value.lower().replace(' ','')

        #ACTUAL COUNT FUNCTION--->>
        for item in results:
            # If song already exists, increase its count
            existing = item[0].lower().replace(' ','')
            if existing==compareValue or compareValue in existing or existing in compareValue:
                item[1] += 1
                found = True
                break
        # If song was not found, add it with a count of 1
        if not found:
            results.append([value, 1])

    #exit line update for loading bar to output table
    print()
    return results

# ==================================================
# LOAD DATA ONCE
# ==================================================

def loadData(data_file):

    results = []
    try:
        with open(data_file, 'r', encoding='utf-8') as file:

            csvImport = csv.reader(file)

            for row in csvImport:

                # String Normalization
                song = row[1]
                artist=row[3]
                if ',' in song:
                    song=song.replace(",","")
                if ',' in artist:
                    artist=artist.replace(',','')


                if " - " in song:
                    song = song.split(" - ", 1)[1]

                for tag in [" (", " ["]:

                    if tag in song:
                        song = song.split(tag, 1)[0]

                results.append([
                    song.strip(),
                    artist.strip(),
                    row[5].strip()
                ])
    except FileNotFoundError:
        print("Error: Data file could not be found. Program has closed because no search could be made")
        results=0
        return results
    return results


def filterMenu(artistSearch,startDate,endDate):


    filtering = True

    while filtering:

        print(f'''
=================
Filtering Options
=================
1. Artist Name {artistSearch}
2. Date Range  {startDate} {endDate}
3. Done Filtering (Filters Optional)
=================
''')

        searchQuery = input("Selection: ")

        if searchQuery == '1':

            artistSearch = input("Enter Artist Name: ").lower()

        elif searchQuery == '2':

            startDate = input("Enter start date (YYYY-MM-DD): ")

            endDate = input("Enter end date (YYYY-MM-DD): ")

        elif searchQuery == '3':

            filtering = False

    return artistSearch, startDate, endDate


def applyFilters(allData,
                 artistSearch='',
                 startDate='',
                 endDate=''):

    results = []
    results.append(["Song Name", "Artist Name", "Date/Time Listened"])
    for row in allData:

        match = True

        if artistSearch != '':

            if artistSearch not in row[1].lower():
                match = False

        rowDate = row[2][:10]

        if startDate != '':

            if rowDate < startDate:
                match = False

        if endDate != '':

            if rowDate > endDate:
                match = False

        if match:
            results.append(row)

    return results






def showResults(results):

    print("\n|              Song Title             |     Artist Name     |       Date       |"
    )

    for item in results:

        song = fit(item[0], 35)
        artist = fit(item[1], 19)
        date = fit(item[2], 16)

        print(
            f"| {song:^35} "
            f"| {artist:^19} "
            f"| {date:^16} |"
        )

    print(f"\n(Search Results: {len(results)})")



def topSongs(results):

    exportData = []

    songs = count(results, 0)
    

    songs = Sort(songs)

    print("\nTop Songs:\n")

    print("===============================================")
    print("|             Song Name               | Count |")
    print("===============================================")

    exportData.append(["Top Songs","Plays"])

    for item in songs:

        print(f"| {fit(item[0],35):^34} " f"| {item[1]:^6} |")

        exportData.append(item)

    print("===============================================")

    return exportData




def topArtists(results):

    exportData = []

    topArtists = count(results,1)

    topArtists = Sort(topArtists)

    print("\n===================================")

    print("Top Artists")

    print("===================================")

    exportData.append(["Top Artists","Listens"])

    for item in topArtists:

        print(
            f"| {fit(item[0],22):^22} "
            f"| {item[1]:^6} |"
        )

        exportData.append(item)

    return exportData




def activityReport(results):

    exportData = []

    print('''
==============
Activity By
==============
1. Day
2. Month
3. Year
==============
''')

    activityTimeFrame = input("Time Frame: ")

    if activityTimeFrame == '1':

        activityCounts = count(results,2,10)

        heading = "Day"

    elif activityTimeFrame == '2':

        activityCounts = count(results,2,7)

        heading = "Month"

    else:

        activityCounts = count(results,2,4)

        heading = "Year"

    
    activityCounts = Sort(activityCounts)
    print("============================")
    print(f"|{heading:^17}| Count  |")
    print("============================")
    exportData.append([heading,"Plays"])

    for item in activityCounts:

        print(
            f"| {fit(item[0],15):^15} "
            f"| {item[1]:^6} |"
        )

        exportData.append(item)
    print("============================")

    return exportData

##
##CODE MODIFICATION ASSESSMENT TASK 3: Make the export filename default to results.csv if the user presses Enter without typing a name.
##

def exportTable(exportData,artistSearch,startDate,endDate):
    exportTag=True
    while exportTag:
        choice = input("Save table? (Y/N): ").lower()
        if choice == 'y' or choice == 'n':
            exportTag=False

    if choice == 'y':

        fileName = input("Enter file name: ")
        if fileName=='':
            fileName='results'



        with open(f"{fileName}.csv",'w',encoding='utf-8') as export:

            
            if len(exportData[0])==2:

                for line in exportData:
                    
                    export.write(f"{line[0]},{line[1]}\n")
            else:
                for line in exportData:
                    
                    export.write(f"{line[0]},{line[1]},{line[2]}\n")
            export.write(f"#Filters: Artist Search: {artistSearch}, Start Date: {startDate}, End Date: {endDate}")

        print("Export complete.")