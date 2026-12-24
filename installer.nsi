; Installer Star PDF. Rakit: makensis installer.nsi (setelah dist/win-unpacked jadi)
Unicode true
!include MUI2.nsh
Name "Star PDF"
OutFile "dist/Star-PDF-Setup.exe"
RequestExecutionLevel user
; Folder tetap, supaya uninstall tidak pernah menghapus folder lain milik pengguna
InstallDir "$LOCALAPPDATA\Programs\Star PDF"
SetCompressor /SOLID lzma
SetCompressorDictSize 64
BrandingText "Star PDF by StarTer"
VIProductVersion 1.3.0.0
VIAddVersionKey "ProductName" "Star PDF"
VIAddVersionKey "CompanyName" "StarTer"
VIAddVersionKey "FileDescription" "Star PDF Setup"
VIAddVersionKey "FileVersion" "1.3.0"
VIAddVersionKey "LegalCopyright" "StarTer"
!define MUI_ICON "build/icon.ico"
!define MUI_UNICON "build/icon.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\Star PDF.exe"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Indonesian"
!define REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\StarPDF"
Section
  SetOutPath "$INSTDIR"
  File /r "dist/win-unpacked/*.*"
  WriteUninstaller "$INSTDIR\Hapus Star PDF.exe"
  CreateShortcut "$SMPROGRAMS\Star PDF.lnk" "$INSTDIR\Star PDF.exe"
  CreateShortcut "$DESKTOP\Star PDF.lnk" "$INSTDIR\Star PDF.exe"
  WriteRegStr HKCU "${REG}" "DisplayName" "Star PDF"
  WriteRegStr HKCU "${REG}" "DisplayVersion" "1.3.0"
  WriteRegStr HKCU "${REG}" "Publisher" "StarTer"
  WriteRegStr HKCU "${REG}" "DisplayIcon" "$INSTDIR\Star PDF.exe"
  WriteRegStr HKCU "${REG}" "UninstallString" '"$INSTDIR\Hapus Star PDF.exe"'
  WriteRegDWORD HKCU "${REG}" "NoModify" 1
  WriteRegDWORD HKCU "${REG}" "NoRepair" 1
SectionEnd
Section "Uninstall"
  Delete "$SMPROGRAMS\Star PDF.lnk"
  Delete "$DESKTOP\Star PDF.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${REG}"
SectionEnd
