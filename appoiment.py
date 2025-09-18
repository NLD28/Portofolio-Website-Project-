import gspread
from oauth2client.service_account import ServiceAccountCredentials

# 🔐 Autentificare Google Sheets
def connect_to_sheet(sheet_name):
    scope = ["https://spreadsheets.google.com/feeds", "https://www.googleapis.com/auth/drive"]
    creds = ServiceAccountCredentials.from_json_keyfile_name("credentials.json", scope)
    client = gspread.authorize(creds)
    sheet = client.open(sheet_name).sheet1
    return sheet

# 🗂 Adăugare rezervare
def add_reservation(sheet, name, date, time, people):
    sheet.append_row([name, date, time, str(people)])
    print("✅ Rezervare adăugată cu succes!")

# 🖥 Interfață simplă în consolă
def main():
    sheet_name = "Rezervari"
    sheet = connect_to_sheet(sheet_name)

    print("📅 Sistem de rezervări")
    name = input("Nume: ")
    date = input("Data (YYYY-MM-DD): ")
    time = input("Ora (HH:MM): ")
    people = input("Număr persoane: ")

    add_reservation(sheet, name, date, time, people)

if __name__ == "__main__":
    main()
